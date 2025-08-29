const Ticket = require("../models/Ticket");
const KnowledgeBase = require("../models/KnowledgeBase");

// Create ticket (User)
const createTicket = async (req, res) => {
  const { title, description, category } = req.body;
   const userId = req.user._id;
  try {
    const ticket = await Ticket.create({
      title,
      description,
      category,
      createdBy: userId,
      status: "open",
      assignedTo: null,
      auditLogs: [{ message: `Ticket created by user ${req.user._id}`, at: new Date() }],
    });

    await runStubAgent(ticket); // AI triage

    const populated = await Ticket.findById(ticket._id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");
    res.status(201).json(populated);
  } catch (error) {
    console.error("createTicket error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Stub AI agent workflow
const runStubAgent = async (ticket) => {
  let predictedCategory = "other";
  let confidence = 0.5;

  const text = `${ticket.title} ${ticket.description}`;
  if (/refund|invoice/i.test(text)) { predictedCategory = "billing"; confidence = 0.9; }
  else if (/error|bug|stack/i.test(text)) { predictedCategory = "tech"; confidence = 0.9; }
  else if (/delivery|shipment|delay/i.test(text)) { predictedCategory = "shipping"; confidence = 0.7; }

  let kbArticles = [];
  try {
    kbArticles = await KnowledgeBase.find({ status: "published", $text: { $search: text } }).limit(3);
  } catch {
    kbArticles = await KnowledgeBase.find({ status: "published" }).limit(3);
  }

  let draftReply = `Hi! Please see the following help articles:\n`;
  kbArticles.forEach((a, i) => { draftReply += `${i + 1}. ${a.title}\n`; });

  const autoCloseThreshold = 0.8;
  let status = confidence >= autoCloseThreshold ? "resolved" : "waiting_human";
  const autoClosed = status === "resolved";

  ticket.status = status;
  ticket.agentSuggestion = { predictedCategory, draftReply, confidence, autoClosed };
  if (!ticket.auditLogs) ticket.auditLogs = [];
  ticket.auditLogs.push({ message: `AI triage set status to "${status}" (confidence=${confidence})`, at: new Date() });

  await ticket.save();
};

// Get all tickets (user sees own, agent/admin sees all)
const getTickets = async (req, res) => {
  try {
    const query = req.user.role === "user" ? { createdBy: req.user._id } : {};
    const tickets = await Ticket.find(query)
      .sort({ createdAt: -1 })
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");
    res.json(tickets);
  } catch (error) {
    console.error("getTickets error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get open tickets for agent/admin
const getOpenTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ status: { $in: ["open", "waiting_human"] } })
      .sort({ createdAt: -1 })
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");
    res.json(tickets);
  } catch (error) {
    console.error("getOpenTickets error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Assign ticket (agent or admin)
// controllers/ticketControllers.js
const assignTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    // Agents can only take an unassigned ticket
    if (req.user.role === "agent") {
      if (ticket.assignedTo && String(ticket.assignedTo) !== String(req.user._id)) {
        return res.status(400).json({ message: "Ticket already assigned to another agent" });
      }
      ticket.assignedTo = req.user._id;
    }

    // Admin must specify assignee explicitly
    else if (req.user.role === "admin") {
      if (!req.body.assigneeId) {
        return res.status(400).json({ message: "Admin must specify assigneeId" });
      }
      ticket.assignedTo = req.body.assigneeId;
    }

    if (!ticket.auditLogs) ticket.auditLogs = [];
    ticket.auditLogs.push({ message: `Ticket assigned to ${ticket.assignedTo}`, at: new Date() });

    await ticket.save();
    const populated = await Ticket.findById(ticket._id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");

    res.json(populated);
  } catch (error) {
    console.error("assignTicket error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Mark in-progress
const markInProgress = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    // Only assigned agent or admin can change this
    if (String(ticket.assignedTo) !== String(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    ticket.status = "waiting_human";
    await ticket.save();

    const populated = await Ticket.findById(ticket._id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Resolve ticket
const resolveTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    ticket.status = "resolved";
    if (!ticket.auditLogs) ticket.auditLogs = [];
    ticket.auditLogs.push({ message: `Ticket resolved by ${req.user._id}`, at: new Date() });

    await ticket.save();
    const populated = await Ticket.findById(ticket._id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");
    res.json(populated);
  } catch (error) {
    console.error("resolveTicket error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get one ticket
const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email");
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    res.json(ticket);
  } catch (error) {
    console.error("getTicketById error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTicket,
  getTickets,
  getOpenTickets,
  assignTicket,
  markInProgress,
  resolveTicket,
  getTicketById,
};






