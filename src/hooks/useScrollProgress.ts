import { useEffect } from "react";

const useScrollProgress = () => {
  useEffect(() => {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("progress");

    const handleScroll = () => {
      // Header scroll state
      if (header) {
        header.classList.toggle(
          "scrolled",
          window.scrollY > 30
        );
      }

      // Scroll progress bar
      if (progress) {
        const doc = document.documentElement;

        const scrollTop = doc.scrollTop;
        const scrollHeight =
          doc.scrollHeight - doc.clientHeight;

        const pct = (scrollTop / scrollHeight) * 100;

        progress.style.width = `${pct}%`;
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
};

export default useScrollProgress;