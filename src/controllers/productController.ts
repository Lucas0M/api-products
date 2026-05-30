import { Request, Response, NextFunction } from "express";
import prisma from "../prisma";
import {
  createProductSchema,
  updateProductSchema,
} from "../schemas/productSchema";

export async function showProducts(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    next(error);
  }
}

export async function showProduct(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const id: number = Number(req.params.id);
    const product = await prisma.product.findUnique({ where: { id } });

    res.json(product);
  } catch (error) {
    next(error);
  }
}

export async function createProduct(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const result = createProductSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({ erro: result.error.flatten().fieldErrors });
    }

    const { name, price, categoryId } = result.data;
    const newProduct = await prisma.product.create({
      data: { name, price, categoryId },
    });
    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
}

export async function updateProduct(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const id: number = Number(req.params.id);
    const result = updateProductSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({ erro: result.error.flatten().fieldErrors });
    }

    const { name, price, categoryId } = result.data;
    const product = await prisma.product.update({
      where: { id },
      data: { name, price, categoryId },
    });
    res.json(product);
  } catch (error) {
    next(error);
  }
}

export async function deleteProduct(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const id: number = Number(req.params.id);

    await prisma.product.delete({ where: { id } });

    res.json({ message: "Product deleted sucessfuly!" });
  } catch (error) {
    next(error);
  }
}
