const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");
const transactionModel = require("../models/transactionModel");
const isLoggedIn = require("../middleware/isLoggedin");

router.get("/", function (req, res) {
  let error = req.flash("error");
  res.render("index", { error, loggedin: false });
});

router.get("/dashboard", isLoggedIn, async function (req, res) {
  let user = await userModel
    .findOne({ email: req.user.email })
    .populate("Transactions");

  // Calculate TotalExpense and CurrBal before rendering
  user.TotalExpense = user.Transactions.reduce((total, transaction) => {
    return total + transaction.Txn_amount;
  }, 0); // Initialize total to 0

  user.CurrBal = user.TotalIncome - user.TotalExpense;

  // Save user only if necessary (explained below)
  if (
    user.isModified("TotalExpense") ||
    user.isModified("CurrBal") ||
    user.isModified("TotalIncome")
  ) {
    await user.save();
  }

  res.render("dashboard", { user });
});

router.get("/addTransaction", isLoggedIn, async function (req, res) {
  let user = await userModel.findOne({ email: req.user.email });
  res.render("addTransaction", {
    user,
    errorMessage: req.flash("error"),
    successMessage: req.flash("success"),
  });
});

router.get("/viewTransaction", isLoggedIn, async function (req, res) {
  try {
    const user = await userModel
      .findOne({ email: req.user.email })
      .populate("Transactions");
    // console.log(user);
    res.render("viewTransactions", { user });
  } catch (error) {
    console.log(error);
  }
});
router.get("/myAccount", isLoggedIn, async function (req, res) {
  try {
    let user = await userModel.findOne({ email: req.user.email });
    res.render("myAccount", { user });
  } catch (error) {
    console.log(error);
  }
});

router.get("/addDetails", isLoggedIn, async function (req, res) {
  let user = await userModel.findOne({ email: req.user.email });
  res.render("addDetails", { user });
});
module.exports = router;
