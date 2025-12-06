import { PostModel } from "../models/post.model";

export const PostService = {
  async createPost(userId: string, title: string, content: string) {
    return PostModel.create({ userId, title, content });
  },

  async getAllPosts() {
    return PostModel.findAll();
  },

  async getPostById(id: string) {
    return PostModel.findById(id);
  },

  async updatePost(id: string, userId: string, data: { title?: string; content?: string }) {
    const post = await PostModel.findById(id);
    if (!post) throw new Error("Post not found");
    if (post.userId !== userId) throw new Error("Not allowed");

    return PostModel.update(id, data);
  },

  async deletePost(id: string, userId: string) {
    const post = await PostModel.findById(id);
    if (!post) throw new Error("Post not found");
    if (post.userId !== userId) throw new Error("Not allowed");

    return PostModel.delete(id);
  }
};
