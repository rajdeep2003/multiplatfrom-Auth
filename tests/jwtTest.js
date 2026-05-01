require("dotenv").config({path: "../.env"});
const {signToken, verifyToken,} = require("../utils/jwt")

const Token = signToken({id: "user1234", role: "admin"});
console.log(`token: ${Token}`);

const verifyId = verifyToken(Token)
console.log(verifyId)