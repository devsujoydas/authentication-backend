const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  { 
    name: { type: String, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, enum: ["user", "admin"], default: "user", index: true },
  },
  { timestamps: true }
);

 
const User = mongoose.model("User", userSchema);
module.exports = User;
