const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    theme: {
      type: String,
      enum: ["light", "dark"],
      default: "light",
    },

    resetPasswordToken: String,

    resetPasswordExpire: String,
  },

  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
