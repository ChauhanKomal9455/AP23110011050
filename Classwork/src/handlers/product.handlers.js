const productService = require("../services/product.services");

const getProducts = (req, res) => {
  const products = productService.getAllProducts();
  res.json(products);
};

const getProductById = (req, res) => {
  const product = productService.getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
};

const createProduct = (req, res) => {
  const { name, price, description } = req.body;
  if (!name || price == null) {
    return res
      .status(400)
      .json({ message: "Product name and price are required" });
  }
  const product = productService.createProduct(name, price, description);
  res.status(201).json(product);
};

const updateProductById = (req, res) => {
  const { name, price, description } = req.body;
  const product = productService.updateProductById(req.params.id, {
    name,
    price,
    description,
  });
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
};

const deleteProductById = (req, res) => {
  const deleted = productService.deleteProductById(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json({ message: "Product deleted" });
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProductById,
  deleteProductById,
};
