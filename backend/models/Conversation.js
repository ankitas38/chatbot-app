const mongoose = require("mongoose");
const { TOPICS, DEFAULT_TOPIC } = require("../config/topics");

const conversationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, default: "New Chat" },
    category: {
      type: String,
      enum: ["casual", "professional", "creative"],
      default: "casual",
    },
    topic: {
      type: String,
      enum: Object.keys(TOPICS),
      default: DEFAULT_TOPIC,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Conversation", conversationSchema);