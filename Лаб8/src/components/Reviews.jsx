import { useEffect, useState } from "react";
import heroDog from "../assets/img/hero-dog.webp";
import reviews from "../data/reviews.js";
import useSlider from "../hooks/useSlider.js";
import { SliderArrow, SliderDots } from "./SliderControls.jsx";
import "./Reviews.css";

const AUTOPLAY_DELAY = 7000;

function Reviews() {
  const { trackRef, index, count, goTo, prev, next } = useSlider({ loop: true });
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.5 },
    );
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [trackRef]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!visible || paused || reduceMotion) {
      return undefined;
    }
    const timer = setTimeout(next, AUTOPLAY_DELAY);
    return () => clearTimeout(timer);
  }, [visible, paused, index, next]);

  return (
    <section className="reviews" id="reviews">
      <img className="reviews-dog" src={heroDog} alt="" width="760" height="821" loading="lazy" />

      <div className="container">
        <h2 className="sr-only">Відгуки</h2>

        <div
          className="slider reviews-slider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <SliderArrow direction="prev" label="Попередній відгук" onClick={prev} />

          <div
            className="slider-track"
            ref={trackRef}
            role="region"
            tabIndex={0}
            aria-label="Відгуки клієнтів"
          >
            {reviews.map((review) => (
              <figure className="review" key={review.id}>
                <img
                  className="avatar"
                  src={review.photo}
                  alt={review.name}
                  width="240"
                  height="240"
                  loading="lazy"
                />
                <blockquote>
                  <p>«{review.text}»</p>
                </blockquote>
                <figcaption>
                  <span className="review-name">{review.name}</span>
                  <span className="review-role">{review.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <SliderArrow direction="next" label="Наступний відгук" onClick={next} />

          <SliderDots
            count={count}
            index={index}
            label="Відгук"
            onSelect={goTo}
          />
        </div>
      </div>
    </section>
  );
}

export default Reviews;
