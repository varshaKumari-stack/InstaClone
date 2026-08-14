const express = require("express");
const userModel = require("../models/user.model");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const authRouter = express.Router();
authRouter.post("/register", async (req, res) => {
  const { username, email, password, bio, profileImage } = req.body;
  const isUserExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });
  if (isUserExists) {
    return res.status(409).json({
      message:
        "User already Exists" +
        (isUserExists.email == email ? " with EmailId" : "with Username"),
    });
  }
  const hash = crypto.createHash("md5").update(password).digest("hex");
  const user = await userModel.create({
    username,
    email,
    password: hash,
    bio,
    profileImage,
  });
  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_TOKEN,
  );
  res.cookie("token", token);
  res.status(201).json({
    message: "User Registered Successfully",
    user: {
      username: user.username,
      email: user.email,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
});
module.exports = authRouter;
