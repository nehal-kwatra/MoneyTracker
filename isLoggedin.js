// function isLoggedIn(req, res, next) {
//     //checks if user is lgoged in or not
//     if (req.cookies.token === "") res.redirect("/login");
//     else {
//       let data = jwt.verify(req.cookies.token, process.env.JWT_KEY);
//       req.user = data;
//       next();
//     }
//   }
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

module.exports = async function (req, res, next) {
  if (!req.cookies.token) {
    req.flash("error", "you need to login first");
    return res.redirect("/");
  }
  try {
    let decoded = jwt.verify(req.cookies.token, process.env.JWT_KEY); //token verification
    let user = await userModel
      .findOne({ email: decoded.email })
      .select("-password"); // finding user data(email) excluding their password.

    req.user = user;
    next();
  } catch (error) {
    req.flash("error", "Something went wrong.");
    res.redirect("/");
  }
};
