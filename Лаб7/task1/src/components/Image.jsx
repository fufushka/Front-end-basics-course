import { useState } from "react";

const START_WIDTH = 500;
const STEP = 50;
const MIN_WIDTH = 150;
const MAX_WIDTH = 850;

function Image({ link, src, alt, extraSrc, extraAlt }) {
  const [isAdded, setIsAdded] = useState(false);
  const [width, setWidth] = useState(START_WIDTH);

  function resize(value) {
    setWidth(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, value)));
  }

  function handleAdd() {
    setWidth(START_WIDTH);
    setIsAdded(true);
  }

  return (
    <div className="image">
      <a href={link}>
        <img src={src} alt={alt} width={START_WIDTH} />
      </a>

      {isAdded && (
        <img className="extra-image" src={extraSrc} alt={extraAlt} width={width} />
      )}

      <div className="controls">
        <button type="button" onClick={handleAdd} disabled={isAdded}>
          Додати
        </button>
        <button
          type="button"
          onClick={() => resize(width + STEP)}
          disabled={!isAdded || width >= MAX_WIDTH}
        >
          Збільшити
        </button>
        <button
          type="button"
          onClick={() => resize(width - STEP)}
          disabled={!isAdded || width <= MIN_WIDTH}
        >
          Зменшити
        </button>
        <button type="button" onClick={() => setIsAdded(false)} disabled={!isAdded}>
          Видалити
        </button>
      </div>
    </div>
  );
}

export default Image;
