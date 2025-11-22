const { JWT_SECRET } = require("../config/configs");
const jwt = require("jsonwebtoken");
const User = require("../modules/user/userModel");

const isVerifyUser = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({ message: "No token found" });
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    const user = await User.findById({ _id: decoded.id }).select("-password")

    req.user = user;

    next();
  } catch (err) {
    console.error("verify error:", err.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }

};

module.exports = isVerifyUser;
