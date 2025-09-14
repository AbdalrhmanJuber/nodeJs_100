const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: String,
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model("User", userSchema);

const orderSchema = new mongoose.Schema({
  item: String,
  total: Number,
  createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model("Order", orderSchema);


(async function createUserAndOrder() {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Insert a new user
    const user = await User.create(
      [{ email: "transaction@example.com" }],
      { session }
    );

    // Insert a new order
    const order = await Order.create(
      [{ item: "Laptop", total: 1200 }],
      { session }
    );

    // Commit transaction
    await session.commitTransaction();
    console.log("Transaction committed ✅");
    console.log("User:", user, "Order:", order);

  } catch (err) {
    // Rollback if anything fails
    await session.abortTransaction();
    console.error("Transaction aborted ❌", err.message);
  } finally {
    session.endSession();
  }
})();
