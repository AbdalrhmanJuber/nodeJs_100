const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  status: String,
  total: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const Order = mongoose.model("Order", orderSchema);

const result = await Order.aggregate([
  {
    $group: {
      _id: "$status",
      totalAmount: { $sum: "$total" },
      count: { $sum: 1 }
    }
  }
]);
