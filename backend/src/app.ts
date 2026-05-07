import express from "express";

import cors from "cors";

import testRoutes
from "./routes/test.routes.js";

import authRoutes
from "./modules/auth/routes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  "/test",
  testRoutes
);
app.use(
  "/auth",
  authRoutes
);
export default app;