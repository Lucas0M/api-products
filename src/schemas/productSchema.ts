import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(3, "Name product must be at least 3 char"),
  price: z.number().positive("Price must be positive"),
  categoryId: z.number("Category ID must be a number"),
});

export const updateProductSchema = z.object({
  name: z.string().min(3, "Name product must be at least 3 char").optional(),
  price: z.number().positive("Price must be positive").optional(),
  categoryId: z.number("Category ID must be a number").optional(),
});
