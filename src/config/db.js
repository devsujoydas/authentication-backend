const mongoose = require("mongoose");
const { MONGO_URI } = require("./configs");

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("mongoDB connected successfully");
  } catch (error) {
    console.error("mongoDB connection error:", error.message);
    process.exit(1);
  }
};
 
module.exports = connectDB
