import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Posts from "./pages/posts";
import Login from "./pages/login";
import Register from "./pages/register";
import CreatePost from "./pages/createPosts";
import ProtectedRoute from "./components/protectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Posts /> },
      { path: "posts", element: <Posts /> },
      { path: "register", element: <Register /> },
      { path: "auth", element: <Login /> },
      {
        path: "create",
        element: (
          <ProtectedRoute>
            <CreatePost />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
