const express = require("express");
const router = express.Router();
const userModel = require("../models/userModel");
const transactionModel = require("../models/transactionModel");
const isLoggedin = require("../middleware/isLoggedin");

router.post("/addTransaction", isLoggedin, async function (req, res) {
  try {
    let user = await userModel.findOne({ email: req.user.email });
    const { date, Txn_amount, category, description } = req.body;
    // console.log("Received data: ", date, Txn_amount, category, description);
    if (user.CurrBal < Txn_amount) {
      req.flash("error", "Insufficient balance for this transaction.");
      return res.redirect("/addTransaction");
    } else if (Txn_amount <= 0) {
      req.flash("error", "Invalid transaction Amount.");
      return res.redirect("/addTransaction");
    } else {
      const Newtxn = await transactionModel.create({
        user: user._id,
        createdAt: date,
        Txn_amount,
        category,
        description,
      });
      user.Transactions.push(Newtxn._id);
      await user.save();
      // res.status(201).json({ message: 'Transaction added successfully', transaction: Newtxn });
      // res.redirect("/dashboard");
      req.flash("success", "Transaction added successfully.");
      res.redirect("/dashboard");
    }
  } catch (error) {
    console.log(error);
    req.flash("error", "An error occurred while adding the transaction.");
    res.redirect("/addTransaction");
  }
});
module.exports = router;
