import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api";
import { usePostsStore } from "../store/postsStore";
import { useAuthStore } from "../store/authstore";
import "../styles/forms.css";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const addPost = usePostsStore((state) => state.addPost);
  const token = useAuthStore((state) => state.token);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title || !summary) return setError("Заполните все поля");

    try {
      setIsLoading(true);
      const res = await fetch(API.posts, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, summary }),
      });

      if (!res.ok) throw new Error("Ошибка при создании поста");

      const newPost = await res.json();
      addPost(newPost);
      navigate("/posts");
    } catch (err) {
      setError(err.message || "Ошибка при создании поста");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Создать новый пост</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit} className="create-form">
        <input
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isLoading}
        />
        <textarea
          placeholder="Описание"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          disabled={isLoading}
          rows={5}
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Создание..." : "Создать пост"}
        </button>
      </form>
    </div>
  );
}
