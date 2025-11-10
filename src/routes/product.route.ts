import express from "express";
import {
  getProducts, createProduct, getProductById, updateProduct, deleteProduct} from "../controllers/product";
import { upload } from "../utils/multer";
import limiter from "../middlewares/rate.limiter";

const router = express.Router();

router.get("/", limiter, getProducts);
router.post("/", upload.single("image"), createProduct);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
