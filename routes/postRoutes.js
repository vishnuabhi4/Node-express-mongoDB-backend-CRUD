import express from "express";
import { getPosts, updatePost, deletePost, addPost } from "../controllers/postControllers.js";
const router = express.Router();

// /api/posts
router.get("/getposts", getPosts);
router.post("/addpost", addPost);
router.delete("/delete/:id", deletePost);
router.patch("/update/:id", updatePost); 

export default router;
 