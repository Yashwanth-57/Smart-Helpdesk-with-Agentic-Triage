// src/pages/AdminArticles.jsx
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { fetchArticles, createArticle, updateArticle, deleteArticle } from "../api/api";
import "../styles/adminArticles.css";

const AdminArticles = () => {
  const { user } = useAuth();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", content: "" });
  const [editingId, setEditingId] = useState(null);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/dashboard" replace />;

  const load = async () => {
    try {
      setLoading(true);
      const data = await fetchArticles();
      setArticles(data);
    } catch (e) {
      console.error("Failed to load articles:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateArticle(editingId, form);
      } else {
        await createArticle(form);
      }
      setForm({ title: "", content: "" });
      setEditingId(null);
      await load();
    } catch (e) {
      console.error("Save failed:", e);
      alert(e?.response?.data?.message || "Save failed");
    }
  };

  const handleEdit = (a) => {
    setForm({ title: a.title, content: a.content });
    setEditingId(a._id);
  };

  const handleDelete = async (id) => {
    try {
      await deleteArticle(id);
      await load();
    } catch (e) {
      console.error("Delete failed:", e);
      alert(e?.response?.data?.message || "Delete failed");
    }
  };

  if (loading) return <p>Loading articles...</p>;

  return (
    <div className="admin-articles">
      <h2>Knowledge Base</h2>
      <form className="article-form" onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />
        <button type="submit">{editingId ? "Update" : "Create"} Article</button>
      </form>

      {articles.length === 0 && <p>No articles found.</p>}

      <ul>
        {articles.map((a) => (
          <li key={a._id}>
            <strong>{a.title}</strong>
            <p>{a.content}</p>
            <div className="article-actions">
              <button onClick={() => handleEdit(a)}>Edit</button>
              <button onClick={() => handleDelete(a._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminArticles;


