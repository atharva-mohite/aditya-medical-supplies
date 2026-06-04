import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Set BASE to your GitHub repo name: /aditya-medical-supplies
// Change this if your repo is named differently
export default defineConfig({
  plugins: [react()],
  base: "/aditya-medical-supplies/",
});
