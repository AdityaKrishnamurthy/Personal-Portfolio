import React, { useState, useEffect } from "react";

import Footer from "../components/Footer";
import ScrollToTopButton from "../components/ScrollToTopButton";
import SnowfallCanvas from "@components/SnowfallCanvas";
import TopNavbar from "../components/TopNavbar";
import { useDarkMode } from "@context/darkModeContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { isDarkMode } = useDarkMode();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {mounted &&
        (new Date().getMonth() >= 11 || new Date().getMonth() <= 1) &&
        isDarkMode && <SnowfallCanvas />}

      <TopNavbar />
      <main>{children}</main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
