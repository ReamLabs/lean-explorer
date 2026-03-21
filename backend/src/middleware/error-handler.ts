import type { NextFunction, Request, Response } from "express";

type AppError = Error & {
  statusCode?: number;
};

export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const statusCode = err.statusCode ?? 500;

  res.status(statusCode).json({
    error: err.message || "Internal server error",
  });
};
