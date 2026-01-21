require("dotenv").config()
const express = require("express");
const bcrypt = require("bcrypt")
const app = express();
const morgan = require("morgan");
const mainRouter = require("./router/main.routes");

app.use(express.json());
app.use(morgan("dev"));
app.use("/api" , mainRouter)


let PORT = process.env.PORT || 3000
app.listen(PORT ,() => console.log(`Server is running on ${PORT}`))