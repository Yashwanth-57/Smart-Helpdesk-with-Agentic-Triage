// frontend/src/api/api.js


import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ---- Auth ----
export const registerUser = async (userData) => {
  const { data } = await API.post("/auth/register", userData);
  return data;
};

export const loginUser = async (credentials) => {
  const { data } = await API.post("/auth/login", credentials);
  return data;
};

// ---- Tickets ----

export const fetchAllTickets = async () => {
  const { data } = await API.get("/tickets");
  return data;
};


export const markInProgress = async (id) => {
  const { data } = await API.put(`/tickets/${id}/progress`);
  return data;
};



export const fetchTickets = async () => {
  const { data } = await API.get("/tickets");
  return data;
};

export const fetchOpenTickets = async () => {
  const { data } = await API.get("/tickets/agent/open");
  return data;
};

export const fetchTicketById = async (id) => {
  const { data } = await API.get(`/tickets/${id}`);
  return data;
};

export const createTicket = async (ticketData) => {
  const { data } = await API.post("/tickets", ticketData);
  return data;
};


export const assignTicket = async (id, assigneeId) => {
  const { data } = await API.put(`/tickets/${id}/assign`, { assigneeId });
  return data;
};


export const resolveTicket = async (id) => {
  const { data } = await API.put(`/tickets/${id}/resolve`);
  return data;
};

// ---- KB ----
export const fetchArticles = async () => {
  const { data } = await API.get("/articles");
  return data;
};

export const createArticle = async (articleData) => {
  const { data } = await API.post("/admin/articles", articleData);
  return data;
};

export const updateArticle = async (id, updateData) => {
  const { data } = await API.put(`/admin/articles/${id}`, updateData);
  return data;
};

export const deleteArticle = async (id) => {
  const { data } = await API.delete(`/admin/articles/${id}`);
  return data;
};

export const updateTicket = async (id, updateData) => {
  const { data } = await API.put(`/tickets/${id}`, updateData);
  return data;
};

export const fetchAgents = async () => {
  const { data } = await API.get("/users?role=agent");
  return data;
};



export default API;





