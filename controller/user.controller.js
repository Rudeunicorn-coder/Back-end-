const User = require("../models/user.Model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER

exports.register = async (req, res) => {
  try {
    const {
      email,
      username,
      address,
      phoneNumber,
      age,
      gender,
      country,
      password,
    } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        sucess: false,
        message: "Email already Exist",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      username,
      address,
      phoneNumber,
      age,
      gender,
      country,
      password: hashedPassword,
    });
    res.status(200).json({
      sucess: true,
      message: "Registration Successful",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Login function

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    let user = await User.findOne({ email });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email or password" });
    }
    let token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT,
      {
        expiresIn: "1hr",
      },
    );
    res.status(200).json({
      sucess: true,
      message: "Login Successful",
      token,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Users function

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json({
      sucess: true,
      message: "users retrieved Successful",
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get User by ID function

exports.getUserById = async (req, res) => {
  try {let user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User retrieved successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update User 
exports.updateUser = async (req, res) => {
  try{
    const {password, ...otherData} = req.body;
    let updatedData = {...otherData};
    if(password){
      const hashedPassword = await bcrypt.hash(password, 10);
      updatedData.password = hashedPassword;
    }

    const user = await User.findByIdAndUpdate(req.params.id, updatedData, {
    new: true, runValidators: true
  }).select("-password");
  if(!user){
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

res.status(200).json({
  success: true,
  message: "User updated successfully",
  user,
});
}catch (error) {
  res.status(500).json({
    success: false,
    message: error.message,
  });
}
};

//DELETE User 
exports.deleteUser = async (req, res) => {
  try{
    const deleteUser = await User.findByIdAndDelete(req.params.id);
    if(!deleteUser){
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};