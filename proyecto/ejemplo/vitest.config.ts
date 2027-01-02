import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts"],
      reporter: ["text", "html"],
      // Requisito del proyecto: la CI falla si el dominio baja de 70 % de líneas cubiertas.
      thresholds: { "src/dominio/**/*.ts": { lines: 70 } },
    },
  },
});
