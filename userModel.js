// const mongoose = require("mongoose");
// mongoose.connect("mongodb+srv://Aditya:AUxSC9qdbg1U2R8V@cluster0.cg2v482.mongodb.net/MoneyTracker");
// const userSchema = mongoose.Schema({
//   fullname: {
//     type: String,
//     minLength: 3,
//     trim: true,
//   },
//   email: String,
//   password: String,
//   Transactions: [
//     {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "transaction",
//     },
//   ],
//   professionType: {
//     type: String,
//     default: "Null",
//   },
//   workingAt: {
//     type: String,
//     default: "Null",
//   },
//   designation: {
//     type: String,
//     default: "Null",
//   },
//   TotalIncome: {
//     type: Number,
//     default: 0,
//   },
//   TotalExpense: {
//     type: Number,
//     default: 0,
//   },
//   CurrBal: {
//     type: Number,
//     default: 0,
//   },
// });

// module.exports = mongoose.model("user", userSchema);
const mongoose = require("mongoose");
// DELETE THIS LINE: mongoose.connect("mongodb+srv://Aditya:AUxSC9qdbg1U2R8V@cluster0.cg2v482.mongodb.net/MoneyTracker");
const userSchema = mongoose.Schema({
  fullname: {
    type: String,
    minLength: 3,
    trim: true,
  },
  email: String,
  password: String,
  Transactions: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "transaction",
    },
  ],
  professionType: {
    type: String,
    default: "Null",
  },
  workingAt: {
    type: String,
    default: "Null",
  },
  designation: {
    type: String,
    default: "Null",
  },
  TotalIncome: {
    type: Number,
    default: 0,
  },
  TotalExpense: {
    type: Number,
    default: 0,
  },
  CurrBal: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("user", userSchema);