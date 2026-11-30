const router = require("express").Router();
const {
  getConversations,
  getConversation,
  deleteConversation,
} = require("../controllers/conversationController");
const { protect } = require("../middleware/auth");

router.use(protect);
router.get("/", getConversations);
router.get("/:id", getConversation);
router.delete("/:id", deleteConversation);

module.exports = router;