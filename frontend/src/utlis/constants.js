// constants.js
// All static constants for the frontend

export const API_BASE_URL = "http://localhost:8080/api"; // Backend base URL

// Roles
export const ROLES = {
  ADMIN: "admin",
  AGENT: "agent",
  USER: "user",
};

// Ticket Status
export const TICKET_STATUS = {
  OPEN: "open",
  RESOLVED: "resolved",
  WAITING_HUMAN: "waiting_human",
};

// Bot auto-close threshold
export const BOT_THRESHOLD = 0.8;
