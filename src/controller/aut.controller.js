const { globalError, ClientError } = require("shokhijakhon-error-handler")
const readFile = require("../utils/readFile");
const writeFile = require("../utils/writeFile");
const jwtService = require("../lib/jwt.service");
const bcrypt = require("bcrypt")
module.exports = {
    async REGISTER(req, res) {
        try {
            let newUser = req.body;
            let users = await readFile("users");
            let checkUser = users.some((u) => u.email == newUser.email)
            if(checkUser) throw new ClientError("User already Exsist", 400)
                newUser.password = await bcrypt.hash(newUser.password, 10)
                newUser = {
                id: users.length? users.at(-1).id+1 : 1 , ...newUser , createdAt : new Date().toLocaleString()
            }
            
            let accesToken = jwtService.createToken({user_id: newUser.id})
            users.push(newUser);
            await writeFile("users", users)
            return res.status(201).json({message: "User succesfully registered", status :201, accesToken})
        } catch (err) {
            return globalError(err, res)
        }
    },
       async LOGIN(req, res) {
        try {
            let user = req.body;
            let users = await readFile("users");
            let findUser = users.find((u) => u.email == user.email)

            if(!findUser) throw new ClientError ("Unauthorized", 401)
                let checkUserPassword = await bcrypt.compare(user.password, findUser.password)
            if(!checkUserPassword) throw new ClientError("User not found", 404)
                let accesToken = jwtService.createToken({user_id: findUser.id})
                return res.json({message: "User logged in ",status: 200, accesToken})            
        } catch (err) {
            return globalError(err, res)
        }
    }
}