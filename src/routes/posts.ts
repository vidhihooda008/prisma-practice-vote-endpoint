import { Router } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../prisma.js";

export const posts = Router();

posts.post("/:id/vote", async (req, res, next) => {
  const postId = parseInt(req.params.id);
  const userId = req.body.userId;

  if (isNaN(postId) || isNaN(userId)) {
    return res.status(400).json({ error: "Invalid input" });
  }

  try {
    const [post] = await prisma.$transaction([
      prisma.post.update({
        where: { id: postId },
        data: { score: { increment: 1 } },
      }),
      prisma.vote.create({
        data: { userId, postId },
      }),
    ]);

    res.status(201).json({
      id: post.id,
      score: post.score,
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") {
        return res.status(404).json({ error: "Post not found" });
      }

      if (err.code === "P2002") {
        return res.status(409).json({ error: "You already voted" });
      }
    }

    next(err);
  }
});

posts.get("/results", async (_req, res, next) => {
  try {
    const rows = await prisma.$queryRaw`
      SELECT id, title, score
      FROM "Post"
      ORDER BY score DESC, id ASC
    `;

    res.json(rows);
  } catch (err) {
    next(err);
  }
});