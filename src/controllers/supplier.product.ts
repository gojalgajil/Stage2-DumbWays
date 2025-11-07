import { prisma } from "../prisma/client";
import { Request, Response } from "express";

export async function getSupplierProducts(req: Request, res: Response) {
  const supplier = (req as any).user;

  try {
    const products = await prisma.supplierStock.findMany({
      where: { supplierId: supplier.id },
      include: { product: true },
    });

    res.json({
      message: "Supplier products retrieved",
      data: products,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch supplier products" });
  }
}
