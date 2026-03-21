import { Router } from "express";

import { healthRouter } from "./health.routes";

export const apiRouter = Router();

apiRouter.get("/", (_req, res) => {
  res.status(200).json({
    message: "Lean Explorer API",
    version: "v1",
  });
});

apiRouter.use("/health", healthRouter);
