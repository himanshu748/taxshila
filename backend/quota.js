import { list, put } from "@vercel/blob";
import { ServiceError } from "./provider.js";

const prefix = "taxshila/demo-v1/";
const slots = 24;
export function demoQuota({ read = list, write = put } = {}) {
  let exhausted = false;
  async function nextSlot() {
    if (exhausted) return null;
    const { blobs } = await read({ prefix, limit: slots });
    const used = new Set(blobs.map((b) => b.pathname));
    for (let i = 0; i < slots; i++) {
      if (!used.has(prefix + i)) return prefix + i;
    }
    exhausted = true;
    return null;
  }
  return {
    async available() {
      try {
        return Boolean(await nextSlot());
      } catch {
        return false;
      }
    },
    async reserve() {
      try {
        const path = await nextSlot();
        if (path) {
          // Concurrent invocations may select the same marker. Only the creator proceeds.
          await write(path, "used", {
            access: "private",
            addRandomSuffix: false,
            allowOverwrite: false,
          });
          return;
        }
      } catch {
        /* Ambiguous writes and conflicts must never reach Sarvam. */
      }
      throw new ServiceError("capacity", 429);
    },
  };
}
