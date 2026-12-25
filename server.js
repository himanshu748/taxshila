import { existsSync } from "node:fs";
import { createApp } from "./backend/app.js";
if (existsSync(".env")) process.loadEnvFile();
export const server = createApp({ key: process.env.SARVAM_API_KEY }).listen(
  process.env.PORT || 4173,
  process.env.HOST || "127.0.0.1",
);
