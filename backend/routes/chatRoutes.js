const router = require("express").Router();
const { sendMessage, rateMessage } = require("../controllers/chatController");
const { protect } = require("../middleware/auth");
const { chatLimiter } = require("../middleware/rateLimiter");
router.use(protect);
router.post("/", chatLimiter, sendMessage);
router.patch("/messages/:id/rate", rateMessage);
module.exports = router;