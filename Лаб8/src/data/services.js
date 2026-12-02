import bath from "../assets/img/service-bath.jpg";
import cats from "../assets/img/service-cats.jpg";
import grooming from "../assets/img/service-grooming.jpg";
import hotel from "../assets/img/service-hotel.jpg";
import training from "../assets/img/service-training.jpg";
import treatment from "../assets/img/service-treatment.jpg";

const services = [
  {
    id: "treatment",
    title: "Лікування",
    text: "Огляд, щеплення й аналізи. Лікар приймає без довгого чекання.",
    photo: treatment,
    alt: "Мопс у захисному комірі після операції",
    width: 700,
    height: 467,
  },
  {
    id: "training",
    title: "Дресирування",
    text: "Вчимо базових команд і спокійно ходити на повідку.",
    photo: training,
    alt: "Коргі й йоркширський терʼєр на прогулянці",
    width: 700,
    height: 467,
  },
  {
    id: "cats",
    title: "Догляд за котами",
    text: "Окремий кабінет лише для котів. Собак за стіною немає, тож кіт менше нервує.",
    photo: cats,
    alt: "Господиня гладить смугастого кота",
    width: 700,
    height: 467,
  },
  {
    id: "grooming",
    title: "Грумінг",
    text: "Стрижемо, вичісуємо колтуни, сушимо феном. Для собак і котів.",
    photo: grooming,
    alt: "Грумерка сушить феном пухнастого пса",
    width: 680,
    height: 620,
  },
  {
    id: "bath",
    title: "Купання",
    text: "Шампунь беремо під тип шерсті. Після купання чистимо вуха й стрижемо кігті.",
    photo: bath,
    alt: "Мокрий спанієль після купання",
    width: 680,
    height: 620,
  },
  {
    id: "hotel",
    title: "Перетримка",
    text: "Доглянемо, поки ви у відпустці. Щовечора надсилаємо фото з прогулянки.",
    photo: hotel,
    alt: "Рудий пес спить на лежанці",
    width: 680,
    height: 620,
  },
];

export function findService(id) {
  return services.find((service) => service.id === id);
}

export default services;
