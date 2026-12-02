import chevronLeft from "../assets/img/chevron-left.svg";
import chevronRight from "../assets/img/chevron-right.svg";
import "./SliderControls.css";

export function SliderArrow({ direction, label, disabled, onClick }) {
  const isPrev = direction === "prev";

  return (
    <button
      className={`slider-arrow ${isPrev ? "arrow-left" : "arrow-right"}`}
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      <img src={isPrev ? chevronLeft : chevronRight} alt="" width="16" height="32" />
    </button>
  );
}

export function SliderDots({ count, index, label, onSelect }) {
  if (count < 2) {
    return null;
  }

  return (
    <div className="slider-dots">
      {Array.from({ length: count }, (_, i) => (
        <button
          className={`slider-dot${i === index ? " is-active" : ""}`}
          key={i}
          type="button"
          aria-label={`${label} ${i + 1} з ${count}`}
          aria-current={i === index ? "true" : undefined}
          onClick={() => onSelect(i)}
        ></button>
      ))}
    </div>
  );
}
