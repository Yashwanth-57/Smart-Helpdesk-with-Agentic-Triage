const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddlewares");
const { allowRoles } = require("../middlewares/roleMiddlewares");
const { createArticle, updateArticle, deleteArticle, getArticles } = require("../controllers/adminControllers");

// Only admin can manage KB
router.use(protect, allowRoles("admin"));

router.post("/kb", createArticle);
router.put("/kb/:id", updateArticle);
router.delete("/kb/:id", deleteArticle);
router.get("/kb", getArticles);

module.exports = router;

