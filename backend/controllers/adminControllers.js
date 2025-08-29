const KnowledgeBase = require("../models/KnowledgeBase");

// Create KB Article
const createArticle = async (req, res) => {
  const { title, body, tags, status } = req.body;
  try {
    const article = await KnowledgeBase.create({ title, body, tags, status });
    res.status(201).json(article);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update KB Article
const updateArticle = async (req, res) => {
  try {
    const article = await KnowledgeBase.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!article) return res.status(404).json({ message: "Article not found" });
    res.json(article);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete KB Article
const deleteArticle = async (req, res) => {
  try {
    const article = await KnowledgeBase.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ message: "Article not found" });
    res.json({ message: "Article deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all KB Articles
const getArticles = async (req, res) => {
  try {
    const articles = await KnowledgeBase.find();
    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createArticle, updateArticle, deleteArticle, getArticles };
