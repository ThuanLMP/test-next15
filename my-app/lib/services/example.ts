import api from "../api";
import { PaginatedResponse, PaginationParams, Post, User } from "../types";

// Example service functions
export const userService = {
  // Get all users
  getUsers: async (params?: PaginationParams) => {
    return await api.get<PaginatedResponse<User>>("/users", params);
  },

  // Get user by ID
  getUserById: async (id: number) => {
    return await api.get<User>(`/users/${id}`);
  },

  // Create new user
  createUser: async (
    userData: Omit<User, "id" | "createdAt" | "updatedAt">
  ) => {
    return await api.post<User>("/users", userData);
  },

  // Update user
  updateUser: async (id: number, userData: Partial<User>) => {
    return await api.put<User>(`/users/${id}`, userData);
  },

  // Delete user
  deleteUser: async (id: number) => {
    return await api.delete(`/users/${id}`);
  },
};

export const postService = {
  // Get all posts
  getPosts: async (params?: PaginationParams) => {
    return await api.get<PaginatedResponse<Post>>("/posts", params);
  },

  // Get post by ID
  getPostById: async (id: number) => {
    return await api.get<Post>(`/posts/${id}`);
  },

  // Create new post
  createPost: async (
    postData: Omit<Post, "id" | "createdAt" | "updatedAt">
  ) => {
    return await api.post<Post>("/posts", postData);
  },

  // Update post
  updatePost: async (id: number, postData: Partial<Post>) => {
    return await api.put<Post>(`/posts/${id}`, postData);
  },

  // Delete post
  deletePost: async (id: number) => {
    return await api.delete(`/posts/${id}`);
  },
};
