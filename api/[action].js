import { createApp } from "../backend/app.js";
import { demoQuota } from "../backend/quota.js";
const key =
  process.env.VERCEL_ENV === "production" && process.env.BLOB_READ_WRITE_TOKEN
    ? process.env.SARVAM_API_KEY?.trim()
    : undefined;
export default createApp({ key, quota: demoQuota(), limit: 6, hosted: true });
