const { Router } = require("express");
const postController = require("../controller/post.controller");

const postRouter = Router()
postRouter.get("/all", postController.GET_POSTS)
postRouter.delete("/:id", postController.DELETE_POST)
postRouter.post("/create", postController.CREATE_POST)
postRouter.get("/:id", postController.GET_MY_POST);


module.exports = postRouter