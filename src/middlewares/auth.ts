import "dotenv/config";
import type { NextFunction, Request, Response } from "express";

export function auth(req: Request, res: Response, next: NextFunction) {
  const TOKEN = req.headers["authorization"];

  if (!TOKEN || TOKEN !== process.env.TOKEN_AUTH) {
    return res.status(403).json({ erro: "Not authorized!" });
  }

  next();
}
