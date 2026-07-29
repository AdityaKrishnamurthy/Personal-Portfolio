import { useEffect, useState } from "react";

export default function useWindowLocation() {
  const [currentURL, setCurrentURL] = useState("");

  useEffect(() => {
    setCurrentURL(window.location.href);
  }, []);

  return { currentURL };
}
