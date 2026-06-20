import js from "@eslint/js"
import globals from "globals"
import { defineConfig } from "eslint/config"

export default defineConfig([
  { 
    files: ["**/*.{js,mjs,cjs}"], 
    plugins: { js }, 
    extends: ["js/recommended"], 
    languageOptions: { globals: globals.node }, 
    rules: {
      "no-unused-vars": "warn",
      "eqeqeq": "error",
      semi: ["error", "never"], 
      indent: ["error", 2],  
      "no-multiple-empty-lines": ["error", { max: 1 }],
    },
  }])
