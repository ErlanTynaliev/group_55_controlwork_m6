import { Link, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authstore";
import "../styles/header.css";

export default function Header() {
  const { user, token, logout } = useAuthStore();
  const location = useLocation();

  const hidePaths = ["/auth", "/login", "/register"];
  if (hidePaths.includes(location.pathname)) return null;

  return (
    <header className="header">
      <div className="header__user">
        {token ? `Привет, ${user?.email}` : "Гость"}
      </div>

      <div className="header__nav">
        {!token && (
          <Link to="/auth" className="header__link">
            Вход
          </Link>
        )}
        {token && (
          <>
            <Link to="/create" className="header__link">
              Создать пост
            </Link>
            <button className="header__logout" onClick={logout}>
              Выйти
            </button>
          </>
        )}
      </div>
    </header>
  );
}
