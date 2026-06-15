const { orders } = require("../models/order.models");
const userService = require("./user.services");
const productService = require("./product.services");

const getAllOrders = () => orders;

const getOrderById = (id) => orders.find((order) => order.id === Number(id));

const createOrder = (userId, productId, quantity) => {
  const user = userService.getUserById(userId);
  const product = productService.getProductById(productId);
  if (!user || !product) return null;

  const order = {
    id: orders.length + 1,
    userId: user.id,
    productId: product.id,
    productName: product.name,
    quantity: Number(quantity),
    totalPrice: Number(quantity) * product.price,
    orderedAt: new Date().toISOString(),
  };
  orders.push(order);
  return order;
};

module.exports = { getAllOrders, getOrderById, createOrder };
