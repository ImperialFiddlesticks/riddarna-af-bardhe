import * as React from "react";
import { Outlet, createRootRoute } from "@tanstack/react-router";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PaperTexture } from "@/components/PaperTexture";
export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <PaperTexture />
      {/* First stop for keyboard users: jumps past the menu. Hidden until
          it gets focus (see .skip-link in index.css). */}
      <a href="#innehall" className="skip-link">
        Hoppa till innehållet
      </a>
      <Header></Header>

      <main id="innehall" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </React.Fragment>
  );
}
