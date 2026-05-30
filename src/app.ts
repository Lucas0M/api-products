import express from "express";
import productRoutes from "./routes/productRoutes";
import { errorHandler } from "./middlewares/errorHandler";
import categoryRoutes from "./routes/categoryRoutes";

const app = express();
app.use(express.json());

app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);
app.use(errorHandler);

export default app;
