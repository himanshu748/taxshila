// Must be the first import in main.jsx: imported schema modules may construct
// Zod objects during module evaluation. Use the interpreter in strict CSP.
import { z } from "zod/v4";
z.config({ jitless: true });
