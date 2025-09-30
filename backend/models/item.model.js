


import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  price: { type: Number, required: true }, // base price
  quantity: { type: Number, default: 1 },
  image: {
    type: String,
  },
  status: {
    type: String,
    enum: ["pending", "live", "sold", "expired"],
    default: "pending"
  },
  auctionStart: { type: Date, required: true },
  auctionEnd: { type: Date, required: true },
  bids: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      amount: { type: Number, required: true },
      time: { type: Date, default: Date.now }
    }
  ],
  winner: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }
}, { timestamps: true });

export const Item = mongoose.model("Item", itemSchema);
