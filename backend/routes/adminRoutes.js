const router = require("express").Router();
const { getStats } = require("../controllers/adminController");
const { protect } = require("../middleware/auth");
const { adminOnly } = require("../middleware/admin");
router.get("/stats", protect, adminOnly, getStats);
module.exports = router;