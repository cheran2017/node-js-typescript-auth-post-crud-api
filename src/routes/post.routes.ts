import { Router } from "express";
import { PostController } from "../controllers/post.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Protected routes
router.post("/", authMiddleware, PostController.create);
router.get("/", PostController.list); // public list
router.get("/:id", PostController.getById);
router.put("/:id", authMiddleware, PostController.update);
router.delete("/:id", authMiddleware, PostController.remove);

export default router;
