const express = require("express");
const router = express.Router();
const userModel = require("../models/userModel");
const transactionModel = require("../models/transactionModel");
const isLoggedin = require("../middleware/isLoggedin");

router.post("/updateFinance", isLoggedin, async function (req, res) {
  try {
    let user = await userModel.findOne({ email: req.user.email });
    const { professiontype, designation, workingat, totalsalary } = req.body;
    user.professionType = professiontype;
    user.workingAt = workingat;
    user.designation = designation;
    user.TotalIncome = totalsalary;
    await user.save();
    res.redirect("/myAccount");
  } catch (error) {
    console.log(error);
  }
});

module.exports = router;
