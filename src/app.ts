import express from "express";
import { posts } from "./routes/posts.js";
export const app = express();
app.use(express.json());
app.use("/posts", posts);
// last-resort error handler
app.use((err: any, _req: any, res: any, _next: any) => {
  console.error(err);
  res.status(500).json({ error: "Internal error" });
});
