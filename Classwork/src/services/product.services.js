const { products } = require("../models/product.models");

const getAllProducts = () => products;

const getProductById = (id) =>
  products.find((product) => product.id === Number(id));

const createProduct = (name, price, description) => {
  const product = {
    id: products.length + 1,
    name,
    price: Number(price),
    description: description || "",
  };
  products.push(product);
  return product;
};

const updateProductById = (id, data) => {
  const product = products.find((product) => product.id === Number(id));
  if (!product) return null;
  if (data.name) product.name = data.name;
  if (data.price != null) product.price = Number(data.price);
  if (data.description != null) product.description = data.description;
  return product;
};

const deleteProductById = (id) => {
  const index = products.findIndex((product) => product.id === Number(id));
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProductById,
  deleteProductById,
};
