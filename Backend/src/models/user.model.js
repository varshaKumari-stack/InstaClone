const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: ["true", "Username is already exists"],
    require: "username is required",
  },
  email: {
    type: String,
    unique: ["true", "With this email user already exists"],
    require: "email is required",
  },
  password: {
    type: String,
    require: "Password is required",
  },
  bio: String,
  profileImage: {
    type: String,
    default: "https://ik.imagekit.io/cit2gmzcv/InstaClone/user1.webp",
  },
});
const userModel = mongoose.model("instaUser", userSchema);
module.exports = userModel;
