import { Prisma } from "../generated/prisma";
import { Request, Response, NextFunction } from "express";

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.log(err);

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2025") {
      return res.status(404).json({ erro: "Item not found!" });
    }
    if (err.code === "P2002") {
      return res.status(409).json({ erro: "Product already registred!" });
    }
  }

  const status = err.status || 500;
  const message = err.message || "Error internal from server!";

  return res.status(status).json(message);
}
