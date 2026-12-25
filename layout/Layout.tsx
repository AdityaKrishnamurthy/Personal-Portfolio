import React from "react";

import CursorSnowEffect from "../components/CursorSnowEffect";
import Footer from "../components/Footer";
import ScrollToTopButton from "../components/ScrollToTopButton";
import TopNavbar from "../components/TopNavbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CursorSnowEffect />
      <TopNavbar />
      <main>{children}</main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
