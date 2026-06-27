const express = require("express");
const {createProduct} = require("../controller/Product.Model.js")
const router =express.Router();

router.post("/", createProduct);

module.exports =router