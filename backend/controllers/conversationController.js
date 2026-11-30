const Conversation = require("../models/Conversation");
const Message = require("../models/Message");
exports.getConversations = async (req, res, next) => {
  try {
    const convos = await Conversation.find({ user: req.user._id })
      .sort({ updatedAt: -1 })
      .lean();
    res.json(convos);
  } catch (err) {
    next(err);
  }
};
exports.getConversation = async (req, res, next) => {
  try {
    const convo = await Conversation.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).lean();
    if (!convo) return res.status(404).json({ message: "Didn't get the Conversation" });
    const messages = await Message.find({ conversation: convo._id })
      .sort({ createdAt: 1 })
      .lean();
    res.json({ conversation: convo, messages });
  } catch (err) {
    next(err);
  }
};
exports.deleteConversation = async (req, res, next) => {
  try {
    const convo = await Conversation.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!convo) return res.status(404).json({ message: "Didn't get the Conversation" });
    await Message.deleteMany({ conversation: convo._id });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};