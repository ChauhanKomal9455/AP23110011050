const { users } = require("../models/user.models");

const getAllUsers = () => users;

const getUserById = (id) => users.find((user) => user.id === Number(id));

const createUser = (name, email) => {
  const user = { id: users.length + 1, name, email };
  users.push(user);
  return user;
};

const updateUserById = (id, data) => {
  const user = users.find((user) => user.id === Number(id));
  if (!user) return null;
  if (data.name) user.name = data.name;
  if (data.email) user.email = data.email;
  return user;
};

module.exports = { getAllUsers, getUserById, createUser, updateUserById };
