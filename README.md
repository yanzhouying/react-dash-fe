# React TypeScript 템플릿

Turaco에서 생성한 React + TypeScript 프론트엔드 템플릿입니다.
빌드 도구는 [Vite](https://vite.dev/)를 사용합니다.
UI는 Tailwind CSS, shadcn/ui(섀드 씨엔 유아이) 스타일의 로컬 컴포넌트, Radix Primitives(래딕스 프리미티브즈)를 기반으로 구성되어 있습니다.
작은 전역 상태는 Redux 대신 Zustand(주스탄트)로 관리합니다.
TanStack Query(탠스택쿼리) 서버 데이터 조회 & 캐싱한다.
shadcn/ui → 화면(UI) 만들기
Radix → UI 동작과 접근성 제공

Tailwind CSS
      ↓
스타일(색상, 크기, 배치)

Radix Primitives
      ↓
UI 동작(접근성, 키보드, 상태관리)

shadcn/ui
      ↓
완성된 UI 컴포넌트 예제

TypeScript 5.9.3으로 설치해야 shadcn/ui 충돌없이 사용가능 6버전하고 충동확인됨.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
