import grinderImage from '../images/angle-grinder.jpg';
import grinderSmall from '../images/angle-grinder-360.jpg';
import jigsawImage from '../images/jigsaw.jpg';
import jigsawSmall from '../images/jigsaw-360.jpg';
import trimmerImage from '../images/garden-trimmer.jpg';
import trimmerSmall from '../images/garden-trimmer-360.jpg';
import bitsImage from '../images/drill-bits.jpg';
import bitsSmall from '../images/drill-bits-360.jpg';

export const tools = [
  {
    page: "product.html",
    acceptsOrders: true,
    id: "drill",
    name: "Дрель",
    brand: "Златоверт",
    imageAlt: "Жёлтая аккумуляторная дрель «Златоверт» с установленным сверлом",
    category: "power",
    image: "https://media.istockphoto.com/id/1169548847/ru/%D1%84%D0%BE%D1%82%D0%BE/%D0%B6%D0%B5%D0%BB%D1%82%D1%8B%D0%B9-%D0%B1%D0%B5%D1%81%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B4%D0%BD%D0%BE%D0%B9-%D1%8D%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D0%BD%D0%BD%D0%BE%D0%B9-%D0%BE%D1%82%D0%B2%D0%B5%D1%80%D1%82%D0%BA%D0%B8-%D1%81%D0%B2%D0%B5%D1%80%D0%BB%D0%B8%D1%82%D1%8C-%D1%80%D1%83%D1%87%D0%BD%D0%BE%D0%B9-%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BC%D0%B5%D0%BD%D1%82-%D0%B8%D0%B7%D0%BE%D0%BB%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B1%D0%B5%D0%BB%D1%8B%D0%B9.jpg?s=612x612&w=is&k=20&c=DPGDD1NXeDnv_kTtmiTWGEQvLBY9-UdxS_wVv22GhuI=",
    description: "Мощный инструмент для дома и ремонта.",
    price: 5999,
    oldPrice: 7999,
    detailIntro: "Мощная дрель для домашних и ремонтных работ!",
    detail: "Универсальный инструмент для ремонта и работы в домашних условиях. Компактный корпус и удобная рукоятка помогают комфортно выполнять повседневные задачи."
  },
  {
    page: "screwdriver.html",
    acceptsOrders: true,
    id: "screwdriver",
    name: "Шуруповёрт",
    brand: "Версталь",
    imageAlt: "Бирюзовый аккумуляторный шуруповёрт «Версталь» с битой",
    category: "power",
    image: "https://media.istockphoto.com/id/926681604/ru/%D1%84%D0%BE%D1%82%D0%BE/%D1%8D%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B0%D1%8F-%D0%BE%D1%82%D0%B2%D0%B5%D1%80%D1%82%D0%BA%D0%B0-%D0%B8%D0%B7%D0%BE%D0%BB%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B0-%D0%BD%D0%B0-%D0%B1%D0%B5%D0%BB%D0%BE%D0%BC-%D1%84%D0%BE%D0%BD%D0%B5.jpg?s=612x612&w=0&k=20&c=gP_P_5YoQEJgeh1knS-XA0ih1tMYr47GTqsppFHQLXY=",
    description: "Для сборки мебели и монтажных работ.",
    price: 4999,
    oldPrice: 6999,
    detailIntro: "Удобный шуруповёрт для сборки мебели, монтажа и домашних ремонтных работ.",
    detail: "Шуруповёрт подходит для закручивания крепежа и выполнения различных монтажных задач. Компактный инструмент удобно использовать дома и в мастерской."
  },
  {
    page: "lawnmower.html",
    acceptsOrders: true,
    id: "lawnmower",
    name: "Газонокосилка",
    brand: "Лугомир",
    imageAlt: "Красно-чёрная колёсная газонокосилка «Лугомир» с травосборником",
    category: "garden",
    image: "https://media.istockphoto.com/id/171269002/ru/%D1%84%D0%BE%D1%82%D0%BE/%D0%B3%D0%B0%D0%B7%D0%BE%D0%BD%D0%BE%D0%BA%D0%BE%D1%81%D0%B8%D0%BB%D0%BA%D0%B0.jpg?s=612x612&w=is&k=20&c=M7o5ctBusw19-Oy3au2PeRp7Y1UEClGovOaDitjLARo=",
    description: "Для ухода за газоном и садовым участком.",
    price: 11999,
    oldPrice: 14999,
    detailIntro: "Практичная газонокосилка для ухода за садом и придомовой территорией.",
    detail: "Газонокосилка помогает поддерживать аккуратный вид газона и ухаживать за зелёными участками. Подойдёт для сезонных работ на даче и в саду."
  }
];

const vacuums = [
  {
    id: "upright-vacuum",
    name: "Вертикальный пылесос",
    brand: "Чистовей",
    imageAlt: "Беспроводной вертикальный пылесос «Чистовей» с синей трубкой и плоской насадкой",
    category: "cleaning",
    image: "https://media.istockphoto.com/id/2208194789/sv/foto/modern-wireless-handheld-vacuum-cleaner-isolated-on-white.jpg?s=1024x1024&w=is&k=20&c=kPM69lgcfC1ietMppVXBbDo44ZSRFEMDWXDg7lMsFGg=",
    description: "Лёгкий и удобный для ежедневной уборки.",
    price: 7990
  },
  {
    id: "robot-vacuum",
    name: "Робот-пылесос",
    brand: "Чистовей",
    imageAlt: "Круглый чёрный робот-пылесос «Чистовей» с панелью управления сверху",
    category: "cleaning",
    image: "https://media.istockphoto.com/id/2153345100/ru/%D1%84%D0%BE%D1%82%D0%BE/%D0%B4%D0%BE%D0%BC%D0%B0%D1%88%D0%BD%D0%B8%D0%B9-%D1%80%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81-%D0%B8%D0%B7%D0%BE%D0%BB%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%BD%D1%8B%D0%B9-%D0%BD%D0%B0-%D0%B1%D0%B5%D0%BB%D0%BE%D0%BC-%D1%84%D0%BE%D0%BD%D0%B5.jpg?b=1&s=612x612&w=0&k=20&c=q_t6JaP6J7IOTj4T3-XHyS9rHrv-XDuYAw-I9l2hxqk=",
    description: "Автоматическая уборка без лишних усилий.",
    price: 12990
  },
  {
    id: "compact-vacuum",
    name: "Компактный пылесос",
    brand: "Чистовей",
    imageAlt: "Синий пылесос «Чистовей» на колёсах с гибким шлангом",
    category: "cleaning",
    image: "https://media.istockphoto.com/id/637077872/sv/foto/vacuum-cleaner.jpg?s=612x612&w=0&k=20&c=C0-UZAt6mSzAhruTo4rcefsrvhA6ABUB8QNvw5m3dLA=",
    description: "Компактный корпус и высокая мощность.",
    price: 5990
  }
];

const additions = [
  {
    id: "angle-grinder",
    name: "Угловая шлифмашина",
    brand: "Версталь",
    imageAlt: "Жёлто-чёрная угловая шлифмашина «Версталь» с диском и боковой рукояткой",
    category: "power",
    image: grinderImage,
    smallImage: grinderSmall,
    description: "Для резки металла и зачистки поверхностей.",
    price: 8490
  },
  {
    id: "jigsaw",
    name: "Аккумуляторный лобзик",
    brand: "Версталь",
    imageAlt: "Жёлто-чёрный аккумуляторный лобзик «Версталь» с металлической подошвой",
    category: "power",
    image: jigsawImage,
    smallImage: jigsawSmall,
    description: "Для прямых и фигурных пропилов в дереве.",
    price: 6990
  },
  {
    id: "garden-trimmer",
    name: "Садовый триммер",
    brand: "Лугомир",
    imageAlt: "Садовый триммер «Лугомир» с длинной штангой, кольцевой рукояткой и кожухом",
    category: "garden",
    image: trimmerImage,
    smallImage: trimmerSmall,
    description: "Для стрижки травы вдоль дорожек и ограждений.",
    price: 7490
  },
  {
    id: "drill-bits",
    name: "Набор свёрл и бит",
    brand: "Златоверт",
    imageAlt: "Набор свёрл и бит «Златоверт» в открытом чёрном кейсе",
    category: "accessories",
    image: bitsImage,
    smallImage: bitsSmall,
    description: "Оснастка для сверления и работы с крепежом.",
    price: 1890
  }
];

export const products = [...tools, ...additions, ...vacuums];
