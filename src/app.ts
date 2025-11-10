import express from "express";
import bodyParser from "body-parser";
import productRoutes from "./routes/product.route";
import supplierRoutes from "./routes/supplier"; //tambahan
import { getPosts, getPostComments, getCommentsSummary } from "./controllers/post";
import { errorHandler } from "./middlewares/errorHandler";
import orderRoutes from "./routes/order.route";
import { corsMiddleware } from "./middlewares/cors";

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(corsMiddleware);

app.use("/products", productRoutes);
app.use("/suppliers", supplierRoutes); 
app.use("/orders", orderRoutes);

app.use("/posts", getPosts);
app.use("/posts/:id/comments", getPostComments);
app.use("/posts/comments-summary", getCommentsSummary);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
