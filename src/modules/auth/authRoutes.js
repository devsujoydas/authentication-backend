const express = require("express");
const router = express.Router();
const { signUpUser, signInUser, logOutUser,} = require("./authController");

router.post("/signup", signUpUser);
router.post("/signin", signInUser);
router.post("/logout", logOutUser);


module.exports = router;
