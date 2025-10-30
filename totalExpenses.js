const mongoose = require("mongoose");
const TotalExpensesSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
  FoodTotal: Number,
  TransportTotal: Number,
  MedicalTotal: Number,
  RentTotal: Number,
  EducationTotal: Number,
  PersonalTotal: Number,
  OtherTotal: Number,
});

module.exports = mongoose.model("totalExpense", TotalExpensesSchema);
