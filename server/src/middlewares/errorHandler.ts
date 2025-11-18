import { Request, Response, NextFunction } from "express";

// Global error handler middleware
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error("❌ Error:", err.message || err);

  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || "Server Error",
  });
};
