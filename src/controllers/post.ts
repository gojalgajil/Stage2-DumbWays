import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const getPosts = async (req: Request, res: Response) => {
  const { category } = req.query;

  try {
    const posts = await prisma.post.findMany({
      where: category
        ? { category: { name: { equals: category as string } } }
        : {},
      include: {
        author: true,
        category: true,
        _count: { select: { comments: true } }, // optional: biar tau jumlah comment
      },
    });

    res.json({ data: posts });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
};

export const getPostComments = async (req: Request, res: Response) => {
  const postId = Number(req.params.id);
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;
  const skip = (page - 1) * limit;

  try {
    const comments = await prisma.comment.findMany({
      where: { postId },
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: { author: true },
    });

    const total = await prisma.comment.count({ where: { postId } });

    res.json({
      page,
      limit,
      total,
      data: comments,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch comments" });
  }
};

export const getCommentsSummary = async (req: Request, res: Response) => {
  const minComments = Number(req.query.minComments) || 0;
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  try {
    const grouped = await prisma.comment.groupBy({
      by: ["postId"],
      _count: { id: true },
      having: {
        id: { _count: { gte: minComments } },
      },
      orderBy: { _count: { id: "desc" } },
      skip,
      take: limit,
    });

    const result = await Promise.all(
      grouped.map(async (item) => {
        const post = await prisma.post.findUnique({
          where: { id: item.postId },
          select: { id: true, title: true },
        });
        return {
          post,
          totalComments: item._count.id,
        };
      })
    );

    res.json({ page, limit, data: result });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch comments summary" });
  }
};

