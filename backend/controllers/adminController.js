const User = require("../models/User");
const Conversation = require("../models/Conversation");
const Message = require("../models/Message");
exports.getStats = async (req, res, next) => {
  try {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const [totalUsers, totalConversations, totalMessages, ratingAgg, recentUsers, messagesPerDay] =
      await Promise.all([
        User.countDocuments(),
        Conversation.countDocuments(),
        Message.countDocuments(),
        Message.aggregate([
          { $match: { rating: { $exists: true } } },
          { $group: { _id: null, avg: { $avg: "$rating" }, count: { $sum: 1 } } },
        ]),
        User.find().select("name email createdAt").sort({ createdAt: -1 }).limit(10).lean(),
        Message.aggregate([
          { $match: { createdAt: { $gte: weekAgo } } },
          {
            $group: {
              _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
              count: { $sum: 1 },
            },
          },
          { $sort: { _id: 1 } },
        ]),
      ]);
    res.json({
      totalUsers,
      totalConversations,
      totalMessages,
      avgRating: ratingAgg[0] ? Number(ratingAgg[0].avg.toFixed(2)) : null,
      ratedCount: ratingAgg[0] ? ratingAgg[0].count : 0,
      recentUsers,
      messagesPerDay,
    });
  } catch (err) {
    next(err);
  }
};