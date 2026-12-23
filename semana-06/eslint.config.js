// Configuración de ESLint de la práctica 6: límites de una rutina de calidad como errores.
// Reemplaza el eslint.config.js de la plantilla con este archivo.
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist/", "coverage/", "node_modules/"] },
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      complexity: ["error", 5],
      "max-depth": ["error", 2],
      "max-params": ["error", 3],
      "max-lines-per-function": ["error", { max: 25, skipComments: true, skipBlankLines: true }],
      "no-else-return": "error",
      "no-lonely-if": "error",
      "no-param-reassign": ["error", { props: true }],
      // Nombres misteriosos: identificadores de una sola letra.
      "id-length": ["error", { min: 2, properties: "never", exceptions: ["_"] }],
    },
  },
  {
    // Números mágicos: solo en el código fuente, no en las pruebas ni en la configuración.
    files: ["src/**/*.ts"],
    ignores: ["src/**/*.test.ts"],
    rules: {
      "@typescript-eslint/no-magic-numbers": ["error", { ignore: [0, 1, -1], ignoreEnums: true }],
    },
  },
  {
    files: ["**/*.js"],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    files: ["**/*.test.ts"],
    rules: { "max-lines-per-function": "off", "id-length": "off" },
  },
);
