import prisma from "../prisma";
import { Request, Response, NextFunction } from "express";
import { createCategorySchema } from "../schemas/categorySchema";

export async function showCategories(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const categories = await prisma.category.findMany();
    res.json(categories);
  } catch (error) {
    next(error);
  }
}

export async function createCategory(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const result = createCategorySchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({ erro: result.error.flatten().fieldErrors });
    }
    const { name } = result.data;
    const newCategory = await prisma.category.create({
      data: { name },
    });
    res.status(201).json(newCategory);
  } catch (error) {
    next(error);
  }
}
