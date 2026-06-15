const userService = require("../services/user.services");

const getUsers = (req, res) => {
  const users = userService.getAllUsers();
  res.json(users);
};

const getUserById = (req, res) => {
  const user = userService.getUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
};

const createUser = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }
  const user = userService.createUser(name, email);
  res.status(201).json(user);
};

const updateUserById = (req, res) => {
  const { name, email } = req.body;
  const user = userService.updateUserById(req.params.id, { name, email });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
};

module.exports = { getUsers, getUserById, createUser, updateUserById };
