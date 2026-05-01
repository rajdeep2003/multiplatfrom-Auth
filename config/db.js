const mongoose = require("mongoose")

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB connected successfully")
    }
    catch(err){
        console.error(`failed to connect to mongo db, ${err}`);
        process.exit(1);
    }
}

module.exports = connectDB;