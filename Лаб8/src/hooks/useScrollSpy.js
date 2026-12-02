import { useEffect, useState } from "react";

function useScrollSpy(sectionIds) {
  const [state, setState] = useState({ scrolled: false, active: null });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const line = window.innerHeight * 0.4;
      const page = document.documentElement;
      let active = null;

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) {
          active = id;
        }
      }
      if (sectionIds.length && window.innerHeight + window.scrollY >= page.scrollHeight - 2) {
        active = sectionIds[sectionIds.length - 1];
      }

      const scrolled = window.scrollY > 40;
      setState((prev) =>
        prev.scrolled === scrolled && prev.active === active ? prev : { scrolled, active },
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [sectionIds]);

  return state;
}

export default useScrollSpy;
