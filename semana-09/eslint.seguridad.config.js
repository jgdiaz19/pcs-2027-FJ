// Análisis estático de seguridad de la práctica 9: tres reglas pequeñas sobre ESLint.
// Uso: npx eslint -c eslint.seguridad.config.js src
import tseslint from "typescript-eslint";

export default tseslint.config({
  files: ["src/**/*.ts"],
  ignores: ["src/**/*.test.ts"],
  extends: [tseslint.configs.base],
  linterOptions: { reportUnusedDisableDirectives: "off" },
  rules: {
    "no-restricted-syntax": [
      "warn",
      {
        selector:
          "CallExpression[callee.property.name=/^(prepare|exec|query)$/] > TemplateLiteral[expressions.length>0]",
        message: "SQL armado con texto variable: usa parámetros o una lista permitida (A05).",
      },
      {
        selector:
          "CallExpression[callee.property.name=/^(prepare|exec|query)$/] > BinaryExpression[operator='+']",
        message: "SQL armado con texto variable: usa parámetros o una lista permitida (A05).",
      },
      {
        selector:
          "LogicalExpression[operator=/^(\\?\\?|\\|\\|)$/][right.type='Literal'] > MemberExpression.left[object.name=/^(entorno|env)$/]",
        message: "Valor predeterminado para una variable de entorno: ¿es un secreto? (A04).",
      },
    ],
  },
});
