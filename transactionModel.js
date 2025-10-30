const mongoose = require("mongoose");
const transactionSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
  createdAt: String,
  Txn_amount: Number,
  category: String,
  description: String,
  TotalExpenses: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "totalExpenses",
    },
  ],
});

module.exports = mongoose.model("transaction", transactionSchema);
