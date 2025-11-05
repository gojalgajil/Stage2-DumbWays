import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const getProducts = async (req: Request, res: Response) => {
  const {
    sortBy,
    order = "asc",
    minPrice,
    maxPrice,
    limit = 10,
    offset = 0,
  } = req.query;

  // Build filter
  const filters: any = {};
  if (minPrice) {
    filters.price = { gte: parseFloat(minPrice as string) };
  }
  if (maxPrice) {
    filters.price = {
      ...(filters.price || {}),
      lte: parseFloat(maxPrice as string),
    };
  }

  try {
    const products = await prisma.product.findMany({
      where: filters,
      orderBy: sortBy
        ? { [sortBy as string]: order as "asc" | "desc" }
        : undefined,
      take: Number(limit),
      skip: Number(offset),
    });

    const total = await prisma.product.count({ where: filters });

    res.json({ data: products, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};