import racket from "./assets/racket.svg";
import balls from "./assets/balls.svg";
import teapot from "./assets/teapot.svg";
import cup from "./assets/cup.svg";
import tea from "./assets/tea.svg";
import thermos from "./assets/thermos.svg";
import float from "./assets/float.svg";
import wobbler from "./assets/wobbler.svg";

const goods = [
  { id: 1, photo: racket, name: "Ракетка для настільного тенісу", price: 1250 },
  { id: 2, photo: balls, name: "Мʼячі для настільного тенісу, 6 шт.", price: 180 },
  { id: 3, photo: teapot, name: "Заварник, 0,8 л", price: 640 },
  { id: 4, photo: cup, name: "Чашка з блюдцем", price: 220 },
  { id: 5, photo: tea, name: "Зелений чай, 100 г", price: 150 },
  { id: 6, photo: thermos, name: "Термос, 1 л", price: 890 },
  { id: 7, photo: float, name: "Поплавок", price: 45 },
  { id: 8, photo: wobbler, name: "Воблер", price: 290 },
];

export default goods;
