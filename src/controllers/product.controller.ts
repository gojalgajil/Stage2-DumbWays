import { Request, Response } from "express";
import { products, Product } from "../data/db";

let nextId = 1;

export const getProducts = (req: Request, res: Response) => {
  res.json(products);
};

export const createProduct = (req: Request, res: Response) => {
  const { name, price } = req.body;
  const newProduct: Product = { id: nextId++, name, price };
  products.push(newProduct);
  res.status(201).json(newProduct);
};

export const getProductById = (req: Request, res: Response) => {
  const id = parseInt(req.params.id!);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

export const updateProduct = (req: Request, res: Response) => {
  const id = parseInt(req.params.id!);
  const { name, price } = req.body;
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  product.name = name ?? product.name;
  product.price = price ?? product.price;
  res.json(product);
};

export const deleteProduct = (req: Request, res: Response) => {
  const id = parseInt(req.params.id!);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  products.splice(index, 1);
  res.json({ message: "Product deleted" });
};
