import js from '@eslint/js';
import ts from 'typescript-eslint';
export default ts.config(js.configs.recommended,...ts.configs.recommended,{files:['src/**/*.ts'],languageOptions:{globals:{window:'readonly',document:'readonly',console:'readonly',setTimeout:'readonly',clearInterval:'readonly',customElements:'readonly',URL:'readonly',Blob:'readonly',FormData:'readonly',crypto:'readonly',confirm:'readonly',structuredClone:'readonly'}},rules:{'@typescript-eslint/no-unused-vars':['error',{argsIgnorePattern:'^_'}]}});
