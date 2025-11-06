import express from "express";
import { addSupplierStock } from "../controllers/supplier";

const router = express.Router();

router.post("/stock", addSupplierStock);

export default router;
