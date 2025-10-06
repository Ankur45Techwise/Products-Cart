const DataModel = require("../models/dataModel");

const ordersModel = new DataModel("orders.json");

const createOrder = (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "Order items required" });
    }

    const orders = ordersModel.read();

    const newOrder = {
      id: orders.length + 1,
      userId: req.user.id,
      items,
      totalAmount,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };

    ordersModel.create(newOrder);

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

const getUserOrders = (req, res) => {
  try {
    const orders = ordersModel.read();
    const userOrders = orders.filter((o) => o.userId === req.user.id);
    userOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({ orders: userOrders });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = { createOrder, getUserOrders };
