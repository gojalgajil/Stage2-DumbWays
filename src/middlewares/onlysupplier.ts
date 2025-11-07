import { Request, Response, NextFunction } from "express";

export function onlySupplier(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user; // ini sudah di-set oleh authenticate

  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (user.role !== "supplier") {
    return res.status(403).json({ message: "Access denied. Supplier only" });
  }

  next();
}