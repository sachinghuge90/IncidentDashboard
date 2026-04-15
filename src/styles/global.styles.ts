import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: light;
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    line-height: 1.5;
    font-weight: 400;
    color: #1b2a41;
    background-color: #f5f8ff;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    min-height: 100vh;
    color: #1b2a41;
  }

  #root {
    min-height: 100vh;
  }

  h1 {
    margin: 0;
    font-size: clamp(1.7rem, 3vw, 2.2rem);
    color: #132238;
  }
`;
