import nextJest from "next/jest.js";

// next/jest configura o Jest para entender o mesmo que o Next entende:
// TypeScript/JSX via SWC, alias de imports (@/*), CSS Modules, etc.
const createJestConfig = nextJest({
  dir: "./",
});

/** @type {import('jest').Config} */
const config = {
  // Arquivo executado antes de cada suíte (carrega os matchers do jest-dom).
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  // Simula um navegador (DOM) para testar componentes React.
  testEnvironment: "jsdom",

  // Onde o Jest procura os testes.
  testMatch: ["**/__tests__/**/*.test.{ts,tsx}"],
};

export default createJestConfig(config);
