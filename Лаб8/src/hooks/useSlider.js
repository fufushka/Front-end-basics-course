import { useCallback, useEffect, useRef, useState } from "react";

function getStops(track) {
  const slides = Array.from(track.children);
  const maxScroll = track.scrollWidth - track.clientWidth;
  const stops = [];

  for (const slide of slides) {
    const left = slide.offsetLeft - slides[0].offsetLeft;
    if (left >= maxScroll - 2) {
      stops.push(maxScroll);
      break;
    }
    stops.push(left);
  }
  return stops;
}

function nearestStop(stops, position) {
  let nearest = 0;
  stops.forEach((stop, i) => {
    if (Math.abs(stop - position) < Math.abs(stops[nearest] - position)) {
      nearest = i;
    }
  });
  return nearest;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useSlider({ loop = false } = {}) {
  const trackRef = useRef(null);
  const stopsRef = useRef([0]);
  const indexRef = useRef(0);
  const [count, setCount] = useState(1);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    let frame = 0;

    const updateIndex = () => {
      indexRef.current = nearestStop(stopsRef.current, track.scrollLeft);
      setIndex(indexRef.current);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateIndex);
    };

    const onResize = () => {
      stopsRef.current = getStops(track);
      setCount(stopsRef.current.length);
      updateIndex();
    };

    const observer = new ResizeObserver(onResize);
    observer.observe(track);
    track.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = useCallback(
    (target) => {
      const stops = stopsRef.current;
      const last = stops.length - 1;
      const stop = loop
        ? (target + stops.length) % stops.length
        : Math.min(Math.max(target, 0), last);
      trackRef.current.scrollTo({
        left: stops[stop],
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [loop],
  );

  const prev = useCallback(() => goTo(indexRef.current - 1), [goTo]);
  const next = useCallback(() => goTo(indexRef.current + 1), [goTo]);

  return {
    trackRef,
    index,
    count,
    goTo,
    prev,
    next,
    canPrev: loop || index > 0,
    canNext: loop || index < count - 1,
  };
}

export default useSlider;
