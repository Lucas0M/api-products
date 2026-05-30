import { Router } from "express";
import { auth } from "../middlewares/auth";
import {
  createProduct,
  updateProduct,
  showProduct,
  showProducts,
  deleteProduct,
} from "../controllers/productController";

const route = Router();

route.get("/", showProducts);
route.get("/:id", showProduct);
route.post("/", auth, createProduct);
route.put("/:id", auth, updateProduct);
route.delete("/:id", auth, deleteProduct);

export default route;
