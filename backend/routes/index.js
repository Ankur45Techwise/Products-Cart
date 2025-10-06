const express = require("express");
const { register, login } = require("../controllers/authController");
const { getProducts } = require("../controllers/productController");
const {
  createOrder,
  getUserOrders,
} = require("../controllers/orderController");
const { authenticateToken } = require("../middleware/auth");

const router = express.Router();

// Auth routes
router.post("/register", register);
router.post("/login", login);

// Product routes
router.get("/products", getProducts);

// Order routes (protected)
router.post("/orders", authenticateToken, createOrder);
router.get("/orders", authenticateToken, getUserOrders);

module.exports = router;
