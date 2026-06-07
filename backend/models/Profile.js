const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },

  username: {
    type: String,
    required: true
  },

  bio: {
    type: String,
    default: ""
  },

  jlptLevel: {
    type: String,
    default: "N5"
  },

  xp: {
    type: Number,
    default: 0
  },

  avatar: {
    type: String,
    default: "https://i.pravatar.cc/150"
  }
});

module.exports = mongoose.model(
  "Profile",
  ProfileSchema
);