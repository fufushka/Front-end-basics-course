import arrowIcon from "../assets/img/icon-arrow-pink.svg";
import services from "../data/services.js";
import useSlider from "../hooks/useSlider.js";
import { SliderArrow, SliderDots } from "./SliderControls.jsx";
import "./Services.css";

function Services() {
  const { trackRef, index, count, goTo, prev, next, canPrev, canNext } = useSlider();

  return (
    <section className="services" id="services">
      <div className="container">
        <h2 className="section-title">Наші послуги</h2>

        <div className="slider services-slider">
          <SliderArrow
            direction="prev"
            label="Попередня послуга"
            disabled={!canPrev}
            onClick={prev}
          />

          <ul className="slider-track" ref={trackRef} tabIndex={0} aria-label="Послуги клініки">
            {services.map((service) => (
              <li className="service" key={service.id}>
                <img
                  className="service-photo"
                  src={service.photo}
                  alt={service.alt}
                  width={service.width}
                  height={service.height}
                  loading="lazy"
                />
                <div className="service-text">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <a className="service-link" href={`booking.html?service=${service.id}`}>
                    Записатися
                    <img src={arrowIcon} alt="" width="16" height="16" />
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <SliderArrow
            direction="next"
            label="Наступна послуга"
            disabled={!canNext}
            onClick={next}
          />
        </div>

        <SliderDots
          count={count}
          index={index}
          label="Показати послуги, позиція"
          onSelect={goTo}
        />
      </div>
    </section>
  );
}

export default Services;
