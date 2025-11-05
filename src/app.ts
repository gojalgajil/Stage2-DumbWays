import express from "express";
import router from "./routes/product";

const app = express();
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`\nIncoming ${req.method} ${req.url}`);
  console.log("Query:", req.query);
  console.log("Body:", req.body);
  next();
});

app.use('/api/v1', router); 

// biar muncul di terminal:
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// app.listen(process.env.PORT, () => {
//     console.log("server is running");
// });