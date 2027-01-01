import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles.css";
import { App } from "./App";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Every page ships prerendered into #root, with its address on it
// (scripts/prerender.mjs): hydrate it there. 404.html is a copy of index.html,
// so an unknown path arrives with the home's markup: discard it, render fresh.
if (root.dataset.path === window.location.pathname) {
  ReactDOM.hydrateRoot(root, app);
} else {
  root.innerHTML = "";
  ReactDOM.createRoot(root).render(app);
}
