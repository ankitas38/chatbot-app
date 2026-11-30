const mongoose = require("mongoose");
const conversationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, default: "New Chat" },
    category: {
      type: String,
      enum: ["casual", "professional", "creative"],
      default: "casual",
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Conversation", conversationSchema);