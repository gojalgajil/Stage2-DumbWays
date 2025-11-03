import express from "express";
import bodyParser from "body-parser";
import productRoutes from "./routes/product.route";
import orderRoutes from "./routes/order.route";

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

app.use("/products", productRoutes);
app.use("/orders", orderRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
