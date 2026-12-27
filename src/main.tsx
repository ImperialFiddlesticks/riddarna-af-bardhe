import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen.ts";

const router = createRouter({
  routeTree,
  // New pages open at the top, links with a hash (e.g. #medlemskap) jump to
  // that section, and Back/Forward return to where you were. Without this
  // the router never resets the scroll position (DESIGN-IDEAS 11d).
  scrollRestoration: true,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
