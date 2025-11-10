import { Request, Response } from "express";
import { prisma } from "../prisma/client";

// GET ALL PRODUCTS + FILTER + SORT + PAGINATION
export const getProducts = async (req: Request, res: Response) => {
  const {
    sortBy,
    order = "asc",
    minPrice,
    maxPrice,
    limit = 10,
    offset = 0,
  } = req.query;

  // Validasi kolom yang boleh disort
  const allowedSortFields = ["id", "name", "price", "stock"];
  const sortField = allowedSortFields.includes(sortBy as string)
    ? (sortBy as string)
    : undefined;

  // Validasi order (asc/desc)
  const sortOrder = order === "desc" ? "desc" : "asc";

  // Build filter
  const filters: any = {};
  if (minPrice) {
    filters.price = { gte: Number(minPrice) };
  }
  if (maxPrice) {
    filters.price = {
      ...(filters.price || {}),
      lte: Number(maxPrice),
    };
  }

  try {
    const products = await prisma.product.findMany({
      where: filters,
      orderBy: sortField ? { [sortField]: sortOrder } : undefined,
      take: Number(limit),
      skip: Number(offset),
    });

    const total = await prisma.product.count({ where: filters });

    res.json({
      message: "Success",
      total,
      data: products,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch products",
      error: error instanceof Error ? error.message : error,
    });
  }
};

// CREATE PRODUCT
export const createProduct = async (req: Request, res: Response) => {
  const { name, price, stock } = req.body;
  const image = req.file ? req.file.filename : null; // ← ambil nama file

  // validasi nama minimal 3 huruf
  if (!name || name.trim().length < 3) {
    return res.status(400).json({
      message: "Product name must be at least 3 characters",
    });
  }

  // validasi harga tidak boleh negatif
  if (Number(price) < 0) {
    return res.status(400).json({
      message: "Price cannot be negative",
    });
  }

  // validasi file wajib (kalau kamu mau wajibkan)
  if (!image) {
    return res.status(400).json({
      message: "Product image is required",
    });
  }

  try {
    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        stock: Number(stock),
        image, // simpan nama file
      },
    });

    return res.status(201).json({
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to create product" });
  }
};

// GET PRODUCT BY ID
export const getProductById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({
    message: "Success",
    data: product,
  });
};

// UPDATE PRODUCT
export const updateProduct = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { name, price, stock } = req.body;

  try {
    const updated = await prisma.product.update({
      where: { id },
      data: {
        name,
        price: Number(price),
        stock: Number(stock),
      },
    });

    res.json({
      message: "Product updated successfully",
      data: updated,
    });
  } catch (error) {
    return res.status(404).json({ message: "Product not found" });
  }
};

// DELETE PRODUCT
export const deleteProduct = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  try {
    await prisma.product.delete({
      where: { id },
    });

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    return res.status(404).json({ message: "Product not found" });
  }
};
