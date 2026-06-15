const express = require("express");
const userHandlers = require("../handlers/user.handlers");
const router = express.Router();

router.get("/", userHandlers.getUsers);
router.get("/:id", userHandlers.getUserById);
router.post("/", userHandlers.createUser);
router.put("/:id", userHandlers.updateUserById);

module.exports = router;
