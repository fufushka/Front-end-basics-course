import { useEffect, useRef } from "react";
import checkIcon from "../assets/img/icon-check.svg";
import { findService } from "../data/services.js";
import { formatDate, petTypes } from "../utils/booking.js";

function BookingSuccess({ booking, onReset }) {
  const titleRef = useRef(null);
  const service = findService(booking.service);
  const petType = petTypes.find((type) => type.value === booking.petType);

  useEffect(() => {
    titleRef.current.focus();
  }, []);

  return (
    <div className="form-card booking-success">
      <span className="success-icon">
        <img src={checkIcon} alt="" width="32" height="32" />
      </span>
      <h2 ref={titleRef} tabIndex={-1}>
        Заявку прийнято
      </h2>
      <p>
        Адміністратор передзвонить на номер {booking.phone}, щоб підтвердити
        запис. У робочий час це займає до 15 хвилин.
      </p>

      <dl className="summary">
        <div>
          <dt>Послуга</dt>
          <dd>{service.title}</dd>
        </div>
        <div>
          <dt>Коли</dt>
          <dd>
            {formatDate(booking.date)}, {booking.time}
          </dd>
        </div>
        <div>
          <dt>Улюбленець</dt>
          <dd>
            {booking.petName}, {petType.label.toLowerCase()}
          </dd>
        </div>
        <div className="summary-last">
          <dt>Власник</dt>
          <dd>{booking.name}</dd>
        </div>
      </dl>

      <div className="form-actions">
        <button className="button" type="button" onClick={onReset}>
          Записати ще когось
        </button>
        <a className="button button-light" href="index.html">
          На головну
        </a>
      </div>
    </div>
  );
}

export default BookingSuccess;
