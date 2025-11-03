import { Request, Response } from "express";
import { orders, products, Order } from "../data/db";

let nextOrderId = 1;

export const getOrders = (req: Request, res: Response) => {
  // tambahkan relasi product info
  const result = orders.map(o => ({
    ...o,
    product: products.find(p => p.id === o.productId),
  }));
  res.json(result);
};

export const createOrder = (req: Request, res: Response) => {
  const { productId, quantity } = req.body;
  const product = products.find(p => p.id === productId);
  if (!product) return res.status(400).json({ message: "Product not found" });

  const newOrder: Order = { id: nextOrderId++, productId, quantity };
  orders.push(newOrder);
  res.status(201).json(newOrder);
};

export const deleteOrder = (req: Request, res: Response) => {
  const id = parseInt(req.params.id!);
  const index = orders.findIndex(o => o.id === id);
  if (index === -1) return res.status(404).json({ message: "Order not found" });

  orders.splice(index, 1);
  res.json({ message: "Order deleted" });
};
