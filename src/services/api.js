import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const api = {
  // Fetch all posts
  getPosts: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Fetch a single post by ID
  getPost: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Fetch comments for a post
  getPostComments: async (postId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/posts/${postId}/comments`);
      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};
