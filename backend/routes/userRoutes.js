
const express = require("express");
const router = express.Router();
const { getAgents } = require("../controllers/userControllers");
const { protect } = require("../middlewares/authMiddlewares");
const { allowRoles } = require("../middlewares/roleMiddlewares");

router.get("/", protect,  getAgents);

module.exports = router;
