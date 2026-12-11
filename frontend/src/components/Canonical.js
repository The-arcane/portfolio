import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ORIGIN = "https://www.raunaqadlakha.com";

export default function Canonical() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", `${ORIGIN}${path}`);
  }, [pathname]);

  return null;
}
