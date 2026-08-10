const mongoose = require("mongoose");
const connectDB = async () => {
    try{
await mongoose.connect(process.env.MONGO_URI);
  console.log("mongodb is connected successfully ");
    }
    catch (error){
        console.log("database connection failed ");
        console.log(error.message);
        process.exit(1);               
    }
}
module.exports = connectDB;