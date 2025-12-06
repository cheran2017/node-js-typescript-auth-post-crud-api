import { Request, Response } from "express";
import { PostService } from "../services/post.service";

export const PostController = {
  async create(req: Request, res: Response) {
    try {
      const userId = req.user!.userId;
      const { title, content } = req.body;
      const post = await PostService.createPost(userId, title, content);
      return res.status(201).json(post);
    } catch (err: any) {
      return res.status(400).json({ message: err.message || "Could not create post" });
    }
  },

  async list(req: Request, res: Response) {
    const posts = await PostService.getAllPosts();
    return res.json(posts);
  },

  async getById(req: Request, res: Response) {
    const post = await PostService.getPostById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    return res.json(post);
  },

  async update(req: Request, res: Response) {
    try {
      const userId = req.user!.userId;
      const { id } = req.params;
      const { title, content } = req.body;
      const updated = await PostService.updatePost(id, userId, { title, content });
      return res.json(updated);
    } catch (err: any) {
      return res.status(400).json({ message: err.message || "Could not update post" });
    }
  },

  async remove(req: Request, res: Response) {
    try {
      const userId = req.user!.userId;
      const { id } = req.params;
      await PostService.deletePost(id, userId);
      return res.status(204).send();
    } catch (err: any) {
      return res.status(400).json({ message: err.message || "Could not delete post" });
    }
  }
};
