// backend/routes/articleRoutes.js
const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddlewares");
const { allowRoles } = require("../middlewares/roleMiddlewares");
const {
  getArticles,
  createArticle,
  updateArticle,
  deleteArticle
} = require("../controllers/articleControllers");

// Fetch all articles
router.get("/", protect, allowRoles("admin"), getArticles);

// Create a new article
router.post("/", protect, allowRoles("admin"), createArticle);

// Update an existing article by ID
router.put("/:id", protect, allowRoles("admin"), updateArticle);

// Delete an article by ID
router.delete("/:id", protect, allowRoles("admin"), deleteArticle);

module.exports = router;




