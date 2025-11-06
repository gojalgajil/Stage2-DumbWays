import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const getOrders = async (req: Request, res: Response) => {
  const orders = await prisma.order.findMany({
    include: {
      product: true,
      user: true,
    },
  });

  res.json({
    message: "Success",
    data: orders,
  });
};

export const createOrder = async (req: Request, res: Response) => {
  const { userId, productId, quantity } = req.body;

  try {
    const result = await prisma.$transaction(async (tx) => {
      // 1. Cek produk ada
      const product = await tx.product.findUnique({
        where: { id: Number(productId) },
      });

      if (!product) {
        throw { status: 404, message: "Product not found" };
      }

      // 2. Validasi stok cukup
      if (product.stock < Number(quantity)) {
        throw { status: 400, message: "Stock tidak mencukupi" };
      }

      // 3. Kurangi stok
      await tx.product.update({
        where: { id: Number(productId) },
        data: { stock: product.stock - Number(quantity) },
      });

      // 4. Simpan order
      const newOrder = await tx.order.create({
        data: {
          userId: Number(userId),
          productId: Number(productId),
          quantity: Number(quantity),
        },
      });

      return newOrder;
    });

    res.status(201).json({
      message: "Order berhasil dibuat!",
      data: result,
    });
  } catch (error: any) {
    res.status(error.status || 500).json({
      message: error.message || "Terjadi kesalahan",
    });
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const order = await prisma.order.findUnique({ where: { id } });
  if (!order) return res.status(404).json({ message: "Order not found" });

  await prisma.order.delete({ where: { id } });

  res.json({ message: "Order deleted" });
};
