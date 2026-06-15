const orderService = require("../services/order.services");

const getOrders = (req, res) => {
  const orders = orderService.getAllOrders();
  res.json(orders);
};

const getOrderById = (req, res) => {
  const order = orderService.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }
  res.json(order);
};

const createOrder = (req, res) => {
  const { userId, productId, quantity } = req.body;
  if (!userId || !productId || !quantity) {
    return res
      .status(400)
      .json({ message: "userId, productId, and quantity are required" });
  }
  const order = orderService.createOrder(userId, productId, quantity);
  if (!order) {
    return res.status(404).json({ message: "User or product not found" });
  }
  res.status(201).json(order);
};

module.exports = { getOrders, getOrderById, createOrder };
