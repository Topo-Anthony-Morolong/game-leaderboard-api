/** @type {import('ts-jest').JestConfigWithTsJest} */
export const preset = "ts-jest";
export const testEnvironment = "node";
export const testMatch = ["**/tests/**/*.test.ts"];
export const verbose = true;
export const clearMocks = true;
