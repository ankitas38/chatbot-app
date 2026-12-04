const Message = require("../models/Message");
const Conversation = require("../models/Conversation");
const { processMessage } = require("../services/chatService");
const { publicTopics } = require("../config/topics");

exports.getTopics = (req, res) => {
  res.json(publicTopics());
};

// REST endpoint (for Postman testing)
exports.sendMessage = async (req, res, next) => {
  try {
    const { conversationId, content, category, topic } = req.body;
    const result = await processMessage({
      user: req.user,
      conversationId,
      content,
      category,
      topic,
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.rateMessage = async (req, res, next) => {
  try {
    const { rating, feedback } = req.body;
    if (!rating || rating < 1 || rating > 5)
      return res.status(400).json({ message: "Rating should be between 1 and 5" });
    const message = await Message.findById(req.params.id);
    if (!message) return res.status(404).json({ message: "Didn't get the Message" });
    const convo = await Conversation.findOne({
      _id: message.conversation,
      user: req.user._id,
    });
    if (!convo) return res.status(403).json({ message: "Not Allowed" });
    message.rating = rating;
    if (feedback) message.feedback = String(feedback).slice(0, 500);
    await message.save();
    res.json(message);
  } catch (err) {
    next(err);
  }
};