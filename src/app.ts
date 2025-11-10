import express from "express";
import productRouter from "./routes/product";
import transferRouter from "./routes/transfer-points";
import authRouter from "./routes/auth"
import path from "path";

const app = express();
app.use(express.json());

app.use((err:any, req:any, res:any, next:any) => {
  console.log(err);
  res
  .status(err.status || 500)
  .json({error: err.message || "internal server error"});
  });


// Logging middleware
app.use((req, res, next) => {
  console.log(`\nIncoming ${req.method} ${req.url}`);
  console.log("Query:", req.query);
  console.log("Body:", req.body);
  next();
});

app.use('/api/v1/products', productRouter);          // untuk product routes
app.use('/api/v1', transferRouter);                 // untuk transfer points routes
app.use('/api/v1/auth', authRouter);               // ← auth routes
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// biar muncul di terminal:
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// app.listen(process.env.PORT, () => {
//     console.log("server is running");
// });

