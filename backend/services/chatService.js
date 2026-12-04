const Conversation = require("../models/Conversation");
const Message = require("../models/Message");
const { generateReply } = require("./aiService");
const { DEFAULT_TOPIC, isValidTopic } = require("../config/topics");

exports.processMessage = async ({ user, conversationId, content, category, topic }) => {
  if (!content || !content.trim()) {
    const e = new Error("Message cannot be empty");
    e.status = 400;
    throw e;
  }
  content = content.trim().slice(0, 4000);

  let convo;
  if (conversationId) {
    convo = await Conversation.findOne({ _id: conversationId, user: user._id });
    if (!convo) {
      const e = new Error("Did not find the Conversation");
      e.status = 404;
      throw e;
    }
    // existing chat: topic is locked, the one sent in the request is ignored
  } else {
    if (topic !== undefined && topic !== null && !isValidTopic(topic)) {
      const e = new Error("Invalid topic");
      e.status = 400;
      throw e;
    }
    const validCat = ["casual", "professional", "creative"].includes(category)
      ? category
      : "casual";
    convo = await Conversation.create({
      user: user._id,
      title: content.slice(0, 40),
      category: validCat,
      topic: topic || DEFAULT_TOPIC,
    });
  }

  const userMessage = await Message.create({
    conversation: convo._id,
    role: "user",
    content,
  });

  // last 20 messages for context
  const recent = await Message.find({ conversation: convo._id })
    .sort({ createdAt: -1 })
    .limit(20);
  const history = recent.reverse();

  const reply = await generateReply({
    history,
    category: convo.category,
    chatbotName: user.settings.chatbotName,
    topic: convo.topic,
  });

  const aiMessage = await Message.create({
    conversation: convo._id,
    role: "assistant",
    content: reply,
  });
  convo.updatedAt = new Date();
  await convo.save();
  return { conversation: convo, userMessage, aiMessage };
};