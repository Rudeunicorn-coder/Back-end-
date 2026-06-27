const Product = require("../models/Product.Model.js");
const User = require("../models/user.Model.js");
exports.createProduct = async (req, res) => {
  try {
    const { title, description, price, rating, image, quantity, createdBy } =
      req.body;
    const existingProduct = await User.findOne({ title });
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Title already Exist",
      });
    }

    const product = await Product.create({
      title,
      description,
      price,
      rating,
      image,
      quantity,
      createdBy,
    });
    res.status(200).json({
      success: true,
      message: "Product Created Successful",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};