import { create } from "zustand";

const storedUser = (() => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
})();

export const useAuthStore = create((set) => ({
  user: storedUser || null,
  token: localStorage.getItem("token") || null,

  login: (user, token) => {
    try {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    } catch (e) {}
    set({ user, token });
  },

  logout: () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    } catch (e) {}
    set({ user: null, token: null });
  },
}));
