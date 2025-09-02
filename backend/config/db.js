const mongoose = require("mongoose");

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongo connected successfully")
    }
    catch(error){
        console.log("connection error")
    }
}
module.exports = connectDB;