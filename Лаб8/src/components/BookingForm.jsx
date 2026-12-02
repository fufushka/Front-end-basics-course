import { useRef, useState } from "react";
import services from "../data/services.js";
import {
  COMMENT_LIMIT,
  MAX_DAYS_AHEAD,
  addDays,
  createBooking,
  formatPhone,
  getSlots,
  isValidPhone,
  petTypes,
  toISODate,
  validateBooking,
} from "../utils/booking.js";
import "./BookingForm.css";

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  petType: "",
  petName: "",
  service: "",
  date: "",
  time: "",
  comment: "",
  agree: false,
};

const fieldOrder = Object.keys(emptyForm);

function serviceFromUrl() {
  const id = new URLSearchParams(window.location.search).get("service");
  return services.some((service) => service.id === id) ? id : "";
}

function Required() {
  return (
    <span className="required" aria-hidden="true">
      *
    </span>
  );
}

function FieldMessage({ name, error, hint }) {
  if (error) {
    return (
      <span className="field-error" id={`${name}-error`}>
        {error}
      </span>
    );
  }
  if (hint) {
    return (
      <span className="field-hint" id={`${name}-hint`}>
        {hint}
      </span>
    );
  }
  return null;
}

function Field({ name, label, required, error, hint, wide, children }) {
  return (
    <div className={`field${wide ? " field-wide" : ""}`}>
      <label className="field-label" htmlFor={name}>
        {label}
        {required && <Required />}
      </label>
      {children}
      <FieldMessage name={name} error={error} hint={hint} />
    </div>
  );
}

function BookingForm({ onBook }) {
  const formRef = useRef(null);
  const [now] = useState(() => new Date());
  const [values, setValues] = useState(() => ({ ...emptyForm, service: serviceFromUrl() }));
  const [touched, setTouched] = useState({});

  const errors = validateBooking(values, now);
  const slots = getSlots(values.date, now);

  function visibleError(name) {
    return touched[name] ? errors[name] : undefined;
  }

  function describedBy(name, hint) {
    if (visibleError(name)) {
      return `${name}-error`;
    }
    return hint ? `${name}-hint` : undefined;
  }

  function setField(name, value) {
    setValues((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "date" && !getSlots(value, now).includes(prev.time)) {
        next.time = "";
      }
      return next;
    });
  }

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setField(name, type === "checkbox" ? checked : value);
  }

  function handleBlur(event) {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    if (name === "phone" && isValidPhone(value)) {
      setField("phone", formatPhone(value));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const invalid = fieldOrder.filter((name) => errors[name]);

    if (invalid.length > 0) {
      setTouched(Object.fromEntries(fieldOrder.map((name) => [name, true])));
      formRef.current.querySelector(`[name="${invalid[0]}"]`).focus();
      return;
    }

    onBook(createBooking(values));
  }

  function inputProps(name, hint) {
    const error = visibleError(name);
    return {
      id: name,
      name,
      value: values[name],
      className: `input${error ? " is-invalid" : ""}`,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": describedBy(name, hint),
      onChange: handleChange,
      onBlur: handleBlur,
    };
  }

  let timePlaceholder = "Спочатку оберіть дату";
  if (values.date) {
    timePlaceholder = slots.length > 0 ? "Оберіть час" : "Вільного часу немає";
  }

  const emailHint = "Надішлемо нагадування за день до візиту";
  const commentHint = `${values.comment.length} з ${COMMENT_LIMIT} символів`;

  return (
    <form className="form-card booking-form" ref={formRef} noValidate onSubmit={handleSubmit}>
      <fieldset className="form-group">
        <legend className="form-group-title">Про вас</legend>
        <div className="form-grid">
          <Field name="name" label="Імʼя" required error={visibleError("name")}>
            <input type="text" autoComplete="name" maxLength={60} required {...inputProps("name")} />
          </Field>

          <Field name="phone" label="Телефон" required error={visibleError("phone")}>
            <input
              type="tel"
              autoComplete="tel"
              placeholder="+38 (0XX) XXX XX XX"
              required
              {...inputProps("phone")}
            />
          </Field>

          <Field name="email" label="Email" hint={emailHint} error={visibleError("email")} wide>
            <input
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              {...inputProps("email", emailHint)}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="form-group">
        <legend className="form-group-title">Про улюбленця</legend>
        <div className="form-grid">
          <fieldset
            className="field field-wide choice-field"
            aria-describedby={describedBy("petType")}
          >
            <legend className="field-label">
              Хто у вас
              <Required />
            </legend>
            <div className="choices">
              {petTypes.map((type) => (
                <label
                  className={`choice${values.petType === type.value ? " is-selected" : ""}`}
                  key={type.value}
                >
                  <input
                    type="radio"
                    name="petType"
                    value={type.value}
                    checked={values.petType === type.value}
                    required
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {type.label}
                </label>
              ))}
            </div>
            <FieldMessage name="petType" error={visibleError("petType")} />
          </fieldset>

          <Field name="petName" label="Кличка" required error={visibleError("petName")}>
            <input type="text" maxLength={40} required {...inputProps("petName")} />
          </Field>

          <Field name="service" label="Послуга" required error={visibleError("service")}>
            <select required {...inputProps("service")}>
              <option value="">Оберіть послугу</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.title}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </fieldset>

      <fieldset className="form-group">
        <legend className="form-group-title">Коли зручно прийти</legend>
        <div className="form-grid">
          <Field name="date" label="Дата" required error={visibleError("date")}>
            <input
              type="date"
              min={toISODate(now)}
              max={toISODate(addDays(now, MAX_DAYS_AHEAD))}
              required
              {...inputProps("date")}
            />
          </Field>

          <Field name="time" label="Час" required error={visibleError("time")}>
            <select required disabled={slots.length === 0} {...inputProps("time")}>
              <option value="">{timePlaceholder}</option>
              {slots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </Field>

          <Field name="comment" label="Що турбує" hint={commentHint} error={visibleError("comment")} wide>
            <textarea
              rows={4}
              maxLength={COMMENT_LIMIT}
              placeholder="Наприклад: третій день погано їсть або пора робити щеплення"
              {...inputProps("comment", commentHint)}
            ></textarea>
          </Field>
        </div>
      </fieldset>

      <div className="field">
        <label className="checkbox">
          <input
            type="checkbox"
            name="agree"
            checked={values.agree}
            required
            aria-invalid={visibleError("agree") ? true : undefined}
            aria-describedby={describedBy("agree")}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <span>
            Погоджуюсь на обробку персональних даних для запису на прийом
            <Required />
          </span>
        </label>
        <FieldMessage name="agree" error={visibleError("agree")} />
      </div>

      <div className="form-actions">
        <button className="button" type="submit">
          Записатися
        </button>
        <p className="form-note">
          <Required /> обовʼязкові поля
        </p>
      </div>
    </form>
  );
}

export default BookingForm;
