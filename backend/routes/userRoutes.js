const router = require("express").Router();
const { updateSettings } = require("../controllers/userController");
const { protect } = require("../middleware/auth");
router.put("/settings", protect, updateSettings);
module.exports = router;