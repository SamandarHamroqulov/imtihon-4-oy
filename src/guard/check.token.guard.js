const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readFile = require("../utils/readFile");
const jwtService = require("../lib/jwt.service");

module.exports = async (req, res, next) => {
    try {
        let accesToken = req.headers.accestoken;
        if(!accesToken) throw new ClientError("Unauthorized", 402)
        let users = await readFile("users")
        let parseToken = jwtService.parseToken(accesToken);
        let checkUser  = users.find((user) => user.id == parseToken.user_id);
        if(!checkUser) throw new ClientError("Unautorized", 401)
            req.checkUser = { id: checkUser.id };
        return next()
    } catch (err) {
       return globalError(err,res) 
    }
}