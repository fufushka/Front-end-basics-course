const form = document.getElementById("form");
const message = document.getElementById("message");

const nameRegex = /^[А-ЯІЇЄҐ][а-яіїєґ']+ [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/;
const idCardRegex = /^[А-ЯІЇЄҐ]{2} №[0-9]{6}$/;
const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.(19|20)[0-9]{2}$/;
const addressRegex = /^м\. [А-ЯІЇЄҐ][А-ЯІЇЄҐа-яіїєґ' -]+$/;
const emailRegex = /^[a-z0-9._]+@[a-z]+\.com$/;

function checkField(id, regex) {
  const input = document.getElementById(id);
  const row = input.parentElement;

  if (regex.test(input.value)) {
    row.classList.remove("error");
    return true;
  } else {
    row.classList.add("error");
    return false;
  }
}

function addLine(win, label, id) {
  const p = win.document.createElement("p");
  p.textContent = label + ": " + document.getElementById(id).value;
  win.document.body.appendChild(p);
}

function showData() {
  const win = window.open("", "_blank", "width=400,height=320");
  win.document.title = "Введені дані";

  const title = win.document.createElement("h2");
  title.textContent = "Введені дані";
  win.document.body.appendChild(title);

  addLine(win, "ПІБ", "name");
  addLine(win, "ID-card", "id-card");
  addLine(win, "Дата народження", "birth-date");
  addLine(win, "Адреса", "address");
  addLine(win, "E-mail", "email");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameOk = checkField("name", nameRegex);
  const idCardOk = checkField("id-card", idCardRegex);
  const dateOk = checkField("birth-date", dateRegex);
  const addressOk = checkField("address", addressRegex);
  const emailOk = checkField("email", emailRegex);

  if (nameOk && idCardOk && dateOk && addressOk && emailOk) {
    message.textContent = "";
    showData();
  } else {
    message.textContent = "Виправте виділені поля";
  }
});
