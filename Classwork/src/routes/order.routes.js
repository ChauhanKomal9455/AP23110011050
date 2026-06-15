const express = require("express");
const orderHandlers = require("../handlers/order.handlers");
const router = express.Router();

router.get("/", orderHandlers.getOrders);
router.get("/:id", orderHandlers.getOrderById);
router.post("/", orderHandlers.createOrder);

module.exports = router;
