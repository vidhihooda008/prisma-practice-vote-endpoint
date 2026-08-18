import { Router } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../prisma.js";

export const posts = Router();

// ===========================================================================
// POST /posts/:id/vote     body: { userId: number }
//
// A vote is TWO writes: bump the post's score AND record a Vote row. They must
// be all-or-nothing, so wrap them in a $transaction.
//
// TODO:
//   1. PARSE    postId from req.params.id (parseInt), userId from req.body.
//   2. VALIDATE if either is NaN -> res.status(400).
//   3. QUERY    prisma.$transaction([ ... ]) with, IN THIS ORDER:
//                 - prisma.post.update(... score: { increment: 1 } ...)
//                 - prisma.vote.create({ data: { userId, postId } })
//               (update first so a missing post fails fast with P2025)
//   4. RESPOND  res.status(201).json({ id, score }).
//   5. ERRORS   catch Prisma.PrismaClientKnownRequestError:
//                 P2025 -> 404 "Post not found"
//                 P2002 -> 409 "You already voted on this post"
//               anything else -> next(err).
// ===========================================================================
posts.post("/:id/vote", async (req, res, next) => {
  // your code here
});

// ===========================================================================
// GET /posts/results   -> a leaderboard, using RAW SQL.
//
// TODO: use prisma.$queryRaw to SELECT id, title, score FROM "Post"
//       ORDER BY score DESC, id ASC, and return the rows as JSON.
// ===========================================================================
posts.get("/results", async (_req, res, next) => {
  // your code here
});
