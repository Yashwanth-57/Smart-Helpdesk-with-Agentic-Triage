const express = require("express");
const router = express.Router();
const {
  createTicket,
  getTickets,
  getOpenTickets,
  assignTicket,
  resolveTicket,
  getTicketById,
  markInProgress,
} = require("../controllers/ticketControllers");
const { protect } = require("../middlewares/authMiddlewares");
const { allowRoles } = require("../middlewares/roleMiddlewares");

// Specific routes first
router.get("/agent/open", protect, allowRoles("agent", "admin"), getOpenTickets);
router.put("/:id/assign", protect, allowRoles("agent", "admin"), assignTicket);
router.put("/:id/progress", protect, allowRoles("agent", "admin"), markInProgress);
router.put("/:id/resolve", protect, allowRoles("agent", "admin"), resolveTicket);

// Generic
router.post("/", protect, allowRoles("user", "agent", "admin"), createTicket);
router.get("/", protect, getTickets);
router.get("/:id", protect, getTicketById);

module.exports = router;





