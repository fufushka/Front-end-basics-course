const table = document.getElementById("table");
const colorPicker = document.getElementById("color-picker");

let number = 1;
for (let i = 0; i < 6; i++) {
  const row = table.insertRow();
  for (let j = 0; j < 6; j++) {
    const cell = row.insertCell();
    cell.textContent = number;
    number++;
  }
}

const myCell = table.rows[0].cells[1];

function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return "rgb(" + r + ", " + g + ", " + b + ")";
}

myCell.addEventListener("mouseover", function () {
  myCell.style.backgroundColor = randomColor();
});

myCell.addEventListener("click", function () {
  myCell.style.backgroundColor = colorPicker.value;
});

myCell.addEventListener("dblclick", function () {
  for (let i = 0; i < 6; i++) {
    table.rows[i].cells[1].style.backgroundColor = colorPicker.value;
  }
});
