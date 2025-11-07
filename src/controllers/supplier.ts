import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client";

export const addSupplierStock = async (req: Request, res: Response, next: NextFunction) => {
  const stockList = req.body;
  const supplierId = (req as any).user.id; // ambil dari token login

  try {
    const result = await prisma.$transaction(async (tx) => {
      for (const item of stockList) {
        const { supplierId, productId, quantity } = item;

        // Validasi jumlah
        if (quantity <= 0) {
          throw { status: 400, message: "Quantity harus lebih dari 0" };
        }

        // Cek supplier
        const supplier = await tx.supplier.findUnique({ where: { id: supplierId } });
        if (!supplier) throw { status: 404, message: `Supplier ID ${supplierId} tidak ditemukan` };

        // Cek product
        const product = await tx.product.findUnique({ where: { id: productId } });
        if (!product) throw { status: 404, message: `Product ID ${productId} tidak ditemukan` };

        // Update stok product
        await tx.product.update({
          where: { id: productId },
          data: { stock: product.stock + quantity },
        });

        // Simpan log ke SupplierStock
        await tx.supplierStock.create({
          data: { supplierId, productId, quantity },
        });
      }
    });

    res.json({ message: "Stok supplier berhasil ditambahkan" });
  } catch (err) {
    next(err);
  }
};
