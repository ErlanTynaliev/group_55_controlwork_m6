import { create } from "zustand";

export const usePostsStore = create((set) => ({
  posts: [],

  setPosts: (posts) => set({ posts }),

  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
}));
