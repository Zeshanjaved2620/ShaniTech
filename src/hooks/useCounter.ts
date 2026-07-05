import { useEffect } from "react";

const useCounter = () => {
  useEffect(() => {
    const counters = document.querySelectorAll<HTMLElement>(".counter");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target as HTMLElement;
          const target = Number(el.dataset.target);

          const duration = 1400;
          const start = performance.now();

          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            el.textContent = Math.round(eased * target).toString();

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
          observer.unobserve(el);
        });
      },
      {
        threshold: 0.4,
      }
    );

    counters.forEach((counter) => observer.observe(counter));

    return () => observer.disconnect();
  }, []);
};

export default useCounter;