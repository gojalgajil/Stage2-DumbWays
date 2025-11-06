import express from "express";
import { getOrders, createOrder, deleteOrder } from "../controllers/order";

const router = express.Router();

router.get("/", getOrders);
router.post("/", createOrder);
router.delete("/:id", deleteOrder);

export default router;
