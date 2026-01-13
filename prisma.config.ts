// prisma.config.ts
import { defineConfig } from "prisma/config";
import "dotenv/config";

console.log("DEBUG: DATABASE_DIRECT_URL", process.env.DATABASE_DIRECT_URL ? "Set" : "Unset");
console.log("DEBUG: DATABASE_URL", process.env.DATABASE_URL ? "Set" : "Unset");

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_DIRECT_URL || process.env.DATABASE_URL!,
  },
});
