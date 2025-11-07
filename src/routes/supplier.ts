import express from "express";
import { addSupplierStock } from "../controllers/supplier";
import { handleRegisterSupplier, handleLoginSupplier } from "../controllers/auth.supplier";
import { authenticate } from "../middlewares/auth.suppplier";
import { onlySupplier } from "../middlewares/onlysupplier";
import { getSupplierProducts } from "../controllers/supplier.product";

const router = express.Router();

router.post("/stock", authenticate, addSupplierStock);
router.post("/register", handleRegisterSupplier);
router.post("/login", handleLoginSupplier);
router.get("/products", authenticate, onlySupplier, getSupplierProducts, addSupplierStock);

router.get("/akunsup", authenticate, (req, res) => {
    res.json({ message : "Protected route"});
});


export default router;
