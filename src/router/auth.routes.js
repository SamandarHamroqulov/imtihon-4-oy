const { Router } = require("express");
const autRouter = Router()
const autController = require("../controller/aut.controller");
const registerValidator = require("../utils/register.validator");
const loginValidator = require("../utils/login.validator");

autRouter.post("/register", registerValidator,  autController.REGISTER)
autRouter.post("/login", loginValidator ,autController.LOGIN)
module.exports = autRouter