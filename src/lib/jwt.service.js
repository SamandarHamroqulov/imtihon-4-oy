const { sign, verify } = require("jsonwebtoken");

module.exports = {
    createToken : (payload) => sign(payload, process.env.PRIVATE_SECRET_KEY),
    parseToken: (token) => verify(token, process.env.PRIVATE_SECRET_KEY)
}