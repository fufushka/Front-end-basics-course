const STORAGE_KEY = "lapka-bookings";
export const MAX_DAYS_AHEAD = 60;
export const COMMENT_LIMIT = 300;

const NAME_PATTERN = /^[\p{L}'ʼ’ -]{2,60}$/u;
const PHONE_PATTERN = /^(?:\+?38)?0\d{9}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const petTypes = [
  { value: "dog", label: "Собака" },
  { value: "cat", label: "Кіт" },
  { value: "other", label: "Інша тварина" },
];

export function toISODate(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function parseDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function formatDate(iso) {
  return parseDate(iso).toLocaleDateString("uk-UA", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function getSlots(iso, now) {
  if (!iso) {
    return [];
  }
  const date = parseDate(iso);
  const weekend = date.getDay() === 0 || date.getDay() === 6;
  const open = weekend ? 10 * 60 : 9 * 60;
  const close = weekend ? 19 * 60 : 21 * 60;
  const slots = [];

  for (let minutes = open; minutes < close; minutes += 30) {
    const start = new Date(date);
    start.setMinutes(minutes);
    if (start - now > 30 * 60 * 1000) {
      const hours = Math.floor(minutes / 60);
      slots.push(`${hours}:${String(minutes % 60).padStart(2, "0")}`);
    }
  }
  return slots;
}

function phoneDigits(value) {
  return value.replace(/[\s()-]/g, "");
}

export function isValidPhone(value) {
  return PHONE_PATTERN.test(phoneDigits(value));
}

export function formatPhone(value) {
  const digits = phoneDigits(value).replace("+", "").replace(/^(?:38)?/, "38");
  return `+${digits.slice(0, 2)} (${digits.slice(2, 5)}) ${digits.slice(5, 8)} ${digits.slice(8, 10)} ${digits.slice(10)}`;
}

export function validateBooking(values, now) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const today = toISODate(now);
  const lastDay = toISODate(addDays(now, MAX_DAYS_AHEAD));

  if (!name) {
    errors.name = "Вкажіть імʼя";
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = "Лише літери, пробіл, апостроф або дефіс";
  }

  if (!values.phone.trim()) {
    errors.phone = "Вкажіть номер телефону";
  } else if (!isValidPhone(values.phone)) {
    errors.phone = "Номер має бути у форматі +38 (0XX) XXX XX XX";
  }

  if (email && !EMAIL_PATTERN.test(email)) {
    errors.email = "Схоже, в адресі помилка";
  }

  if (!values.petType) {
    errors.petType = "Оберіть, хто у вас";
  }

  if (!values.petName.trim()) {
    errors.petName = "Вкажіть кличку";
  }

  if (!values.service) {
    errors.service = "Оберіть послугу";
  }

  if (!values.date) {
    errors.date = "Оберіть дату";
  } else if (values.date < today) {
    errors.date = "Ця дата вже минула";
  } else if (values.date > lastDay) {
    errors.date = `Записуємо не далі ніж на ${MAX_DAYS_AHEAD} днів уперед`;
  } else if (getSlots(values.date, now).length === 0) {
    errors.date = "На цей день вільного часу вже немає";
  }

  if (!values.time && !errors.date) {
    errors.time = "Оберіть час";
  }

  if (values.comment.length > COMMENT_LIMIT) {
    errors.comment = `Не більше ${COMMENT_LIMIT} символів`;
  }

  if (!values.agree) {
    errors.agree = "Без згоди ми не зможемо вас записати";
  }

  return errors;
}

export function createBooking(values) {
  return {
    ...values,
    id: Date.now(),
    name: values.name.trim(),
    phone: formatPhone(values.phone),
    email: values.email.trim(),
    petName: values.petName.trim(),
    comment: values.comment.trim(),
  };
}

export function bookingStart(booking) {
  const [hours, minutes] = booking.time.split(":").map(Number);
  const start = parseDate(booking.date);
  start.setHours(hours, minutes);
  return start;
}

export function loadBookings(now) {
  try {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(list)) {
      return [];
    }
    return list.filter((booking) => bookingStart(booking) > now);
  } catch {
    return [];
  }
}

export function saveBookings(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function sortBookings(list) {
  return [...list].sort((a, b) => bookingStart(a) - bookingStart(b));
}
