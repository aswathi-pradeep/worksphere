const mongoose = require("mongoose");
const User = require("../models/User");
require("dotenv").config();
const bcrypt = require("bcryptjs");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash("123456", 10);

    const exists = await User.findOne({ email: "admin@site.com" });

    if (!exists) {
      await User.create({
        name: "Admin",
        email: "admin@gmail.com",
        password: hashedPassword, // will be hashed if your model uses pre-save middleware
        role: "admin",
      });

      console.log("✅ Admin created");
    } else {
      console.log("⚠️ Admin already exists");
    }

    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

createAdmin();