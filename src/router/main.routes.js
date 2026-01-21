const { Router } = require("express");
const autRouter = require("./auth.routes");
const checkTokenGuard = require("../guard/check.token.guard");
const postRouter = require("./posts.routes");

const mainRouter = Router();
mainRouter.use("/auth", autRouter)
mainRouter.use(checkTokenGuard)
mainRouter.use("/posts",postRouter )
module.exports = mainRouter