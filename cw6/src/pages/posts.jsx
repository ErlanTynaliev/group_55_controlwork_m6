import { useEffect, useState } from "react";
import { usePostsStore } from "../store/postsStore";
import { useAuthStore } from "../store/authstore";
import { API } from "../api";
import "../styles/posts.css";

export default function Posts() {
  const { posts, setPosts } = usePostsStore();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setIsLoading(true);
        setError("");

        const res = await fetch(API.posts);
        if (!res.ok) throw new Error(`Ошибка загрузки постов (${res.status})`);

        const data = await res.json();

        const postsArray = Array.isArray(data) ? data : data.data || [];

        setPosts(postsArray);
      } catch (err) {
        setError(err.message || "Ошибка при загрузке постов");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, [setPosts]);

  if (isLoading) return <div className="loading">Загрузка...</div>;
  if (error) return <div className="error">Ошибка: {error}</div>;
  if (!posts.length) return <div className="empty-state">Постов пока нет</div>;

  const visiblePosts = token ? posts : posts.slice(0, 10);

  return (
    <div className="posts-container">
      {visiblePosts.map((post) => {
        const title = post.title || post.name || `(id:${post.id || post._id})`;
        const summary =
          post.summary ||
          (post.price
            ? `${post.price}${post.year ? ` • ${post.year}` : ""}`
            : "(Нет описания)");

        return (
          <div key={post.id || post._id} className="post-card">
            <h3 className="post-title">{title}</h3>
            <p className="post-summary">{summary}</p>
          </div>
        );
      })}
      {!token && posts.length > 10 && (
        <div className="posts-limited">
          Показано {visiblePosts.length} из {posts.length} постов.
          <br />
          <a href="/auth">Войдите</a> или{" "}
          <a href="/register">зарегистрируйтесь</a> чтобы увидеть остальные
        </div>
      )}
    </div>
  );
}
