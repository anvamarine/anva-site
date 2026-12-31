// Build-time renderer. Used only by vite.config.ts to write real page content
// into each static HTML file, so crawlers see the text without running JavaScript.
// The browser entry (main.tsx) is unchanged and replaces this markup on load.
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";

export function renderPage(path: string): string {
  return renderToString(
    <Router ssrPath={path}>
      <App />
    </Router>,
  );
}
