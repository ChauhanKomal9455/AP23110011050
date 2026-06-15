const express = require("express");
const productHandlers = require("../handlers/product.handlers");
const router = express.Router();

router.get("/", productHandlers.getProducts);
router.get("/:id", productHandlers.getProductById);
router.post("/", productHandlers.createProduct);
router.put("/:id", productHandlers.updateProductById);
router.delete("/:id", productHandlers.deleteProductById);

module.exports = router;
