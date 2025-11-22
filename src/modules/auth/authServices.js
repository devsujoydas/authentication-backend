const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken"); 
const User = require("../user/userModel");
const { JWT_SECRET } = require("../../config/configs");


const signUpUserService = async (name, email, password, res) => {
  const exists = await User.findOne({ email });
  if (exists) throw new Error("Email already exists");

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword });

  const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "15m", });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return {
    message: "SignUp Successfully",
    user: { _id: user._id, name: user.name, email: user.email },
  };
};




const signInUserService = async (email, password, res) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Wrong password");

  const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "15m", });

  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return {
    message: "Login successful",
    user: { _id: user._id, name: user.name, email: user.email },
     };
};



const logOutUserService = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
};



module.exports = {
  signUpUserService,
  signInUserService,
  logOutUserService,
};
