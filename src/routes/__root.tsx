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
      <Header></Header>

      <Outlet />
      <Footer />
    </React.Fragment>
  );
}
