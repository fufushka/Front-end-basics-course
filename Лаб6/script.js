const button = document.getElementById("load-button");
const usersBox = document.getElementById("users");

function addLine(card, label, value) {
  const p = document.createElement("p");
  p.textContent = label + ": " + value;
  card.appendChild(p);
}

function showUser(user) {
  const card = document.createElement("div");
  card.className = "card";

  const img = document.createElement("img");
  img.src = user.picture.large;
  img.alt = "Фото користувача";
  card.appendChild(img);

  const coordinates = user.location.coordinates;

  addLine(card, "Країна", user.location.country);
  addLine(card, "E-mail", user.email);
  addLine(card, "Телефон", user.phone);
  addLine(card, "Координати", coordinates.latitude + ", " + coordinates.longitude);

  usersBox.appendChild(card);
}

button.addEventListener("click", function () {
  fetch("https://randomuser.me/api/?results=6")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      usersBox.innerHTML = "";
      data.results.forEach(showUser);
    })
    .catch(function (error) {
      usersBox.textContent = "Помилка завантаження: " + error.message;
    });
});
