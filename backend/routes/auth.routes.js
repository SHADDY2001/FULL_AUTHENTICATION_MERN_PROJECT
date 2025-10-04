const express = require("express");
const { signUp, signIn, logout } = require("../controller/auth.controllers.js");

const authRouter = express.Router();

authRouter.post("/signup", signUp);
authRouter.post("/signin", signIn);
authRouter.post("/logout", logout);

module.exports = authRouter;
