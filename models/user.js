const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        minlength: 6,
        required: true,
        select: false
    },
    role:{
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }

})

const User = mongoose.model("User", userSchema)
module.exports= User