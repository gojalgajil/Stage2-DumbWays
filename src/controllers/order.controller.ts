import { Request, Response } from "express";
import { prisma } from "../data/db"; // path sesuai proyekmu

export const getOrders = async (req: Request, res: Response) => {
  const orders = await prisma.order.findMany({
    include: {
      product: true, // supaya product detail ikut muncul
    },
  });
  res.json(orders);
};

export const createOrder = async (req: Request, res: Response) => {
  const { productId, quantity } = req.body;

  // pastikan product ada
  const product = await prisma.product.findUnique({
    where: { id: Number(productId) },
  });
  if (!product) return res.status(400).json({ message: "Product not found" });

  const newOrder = await prisma.order.create({
    data: {
      productId: Number(productId),
      quantity: Number(quantity),
    },
  });

  res.status(201).json(newOrder);
};

export const deleteOrder = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id!);

  const order = await prisma.order.findUnique({
    where: { id },
  });
  if (!order) return res.status(404).json({ message: "Order not found" });

  await prisma.order.delete({
    where: { id },
  });

  res.json({ message: "Order deleted" });
};

