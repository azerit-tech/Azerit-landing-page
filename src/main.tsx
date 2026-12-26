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

// index.html ships with the landing page prerendered into #root — hydrate it,
// and its French twin, fr/index.html, the same way.
// 404.html is a copy of index.html, so an unknown path also arrives with that
// markup; there it doesn't match the route, so discard it and render fresh.
if (root.hasChildNodes() && ["/", "/fr/"].includes(window.location.pathname)) {
  ReactDOM.hydrateRoot(root, app);
} else {
  root.innerHTML = "";
  ReactDOM.createRoot(root).render(app);
}
