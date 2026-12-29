require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");

const verifyAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const admin = await User.findOneAndUpdate(
      {
        email: process.env.ADMIN_EMAIL.toLowerCase(),
        role: "admin"
      },
      {
        $set: { isVerified: true }
      },
      { new: true }
    );

    if (!admin) {
      console.log("Admin account not found!");
      return;
    }

    console.log("Admin email verified successfully!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

verifyAdmin();