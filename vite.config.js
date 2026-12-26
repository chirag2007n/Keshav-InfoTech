// Import Vite's configuration helper for a clean configuration object.
import { defineConfig } from "vite";
// Import the React plugin so Vite can process JSX files.
import react from "@vitejs/plugin-react";

// Export the Vite configuration used by the development server and build.
export default defineConfig({
  // Enable React Fast Refresh and JSX transformation.
  base: "./", // Keep assets relative for any GitHub project folder.
  build: { outDir: "docs" }, // Publish the generated folder directly from the main branch.
  plugins: [react()],
});
