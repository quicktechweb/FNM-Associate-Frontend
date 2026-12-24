import { build } from "vite";

// Set RAYON_NUM_THREADS cross-platform to prevent Rust memory panics
process.env.RAYON_NUM_THREADS = process.env.RAYON_NUM_THREADS || "2";

try {
  await build();
} catch (err) {
  console.error("Build failed:", err);
  process.exit(1);
}
