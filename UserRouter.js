const express = require("express");
const router = express.Router();
const transactionModel = require("../models/transactionModel");
const {
  registeredUser,
  loginUser,
  logout,
} = require("../controllers/authController");


router.post("/register", registeredUser);

router.post("/login", loginUser);

router.get("/logout", logout);

module.exports = router;
