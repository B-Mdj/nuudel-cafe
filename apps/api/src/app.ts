import cors from "cors";
import express from "express";
import type { Express } from "express";
import { config } from "./config";
import { errorHandler, notFoundHandler } from "./middleware/errors";
import { bookingsRouter } from "./routes/bookings";
import { healthRouter } from "./routes/health";
import { ordersRouter } from "./routes/orders";
import { paymentsRouter } from "./routes/payments";

export const app: Express = express();

app.disable("x-powered-by");
app.use(cors({ origin: config.webOrigin, methods: ["GET", "POST"] }));
app.use(express.json({ limit: "16kb" }));

app.use("/health", healthRouter);
app.use("/orders", ordersRouter);
app.use("/payments", paymentsRouter);
app.use("/bookings", bookingsRouter);

app.use(notFoundHandler);
app.use(errorHandler);
