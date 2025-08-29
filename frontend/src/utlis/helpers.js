// helpers.js
// Common helper functions used across the app

// Example: Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString();
};

// Example: Capitalize first letter
export const capitalize = (text) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

// Example: Check if user role matches
export const hasRole = (user, role) => {
  return user?.role === role;
};

