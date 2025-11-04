import { Request, Response } from "express";
import { prisma } from "../data/db";

export const getProducts = async (req: Request, res: Response) => {
  const products = await prisma.product.findMany();
  res.json(products);
};

export const createProduct = async (req: Request, res: Response) => {
  const { name, price } = req.body;

  const newProduct = await prisma.product.create({
    data: {
      name,
      price: Number(price),
    },
  });

  res.status(201).json(newProduct);
};

export const getProductById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id!);

  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) return res.status(404).json({ message: "Product not found" });

  res.json(product);
};

export const updateProduct = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id!);
  const { name, price } = req.body;

  const updatedProduct = await prisma.product.update({
    where: { id },
    data: {
      name: name ?? undefined,
      price: price !== undefined ? Number(price) : undefined,
    },
  });

  res.json(updatedProduct);
};

export const deleteProduct = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id!);
  await prisma.product.delete({ where: { id } });
  res.json({ message: "Product deleted" });
};

