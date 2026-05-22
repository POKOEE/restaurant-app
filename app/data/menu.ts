import type { MenuItem } from "~/types";

export const menuData: MenuItem[] = [
  {
    id: 1,
    name: "Тост с авокадо и яйцом",
    description: "Тост с авокадо и яйцом с листиками базилика и оливковым маслом",
    price: 250,
    category: "Закуски",
    image: new URL("../assets/avocado_toast.avif", import.meta.url).href,
  },
  {
    id: 2,
    name: "Багет с черной икрой",
    description: "Багет с черной икрой и кусочками сот с медом",
    price: 250,
    category: "Закуски",
    image: new URL("../assets/bread_with_caviar.avif", import.meta.url).href,
  },
  {
    id: 3,
    name: "Чипсы и мясная нарезка",
    description: "Чипсы и мясная нарезка с сыром и оливками",
    price: 250,
    category: "Закуски",
    image: new URL("../assets/chips_with_meat.avif", import.meta.url).href,
  },
  {
    id: 4,
    name: "Греческий салат",
    description: "Греческий салат с оливками, помидорами, красным болгарским перцем и орегано",
    price: 250,
    category: "Закуски",
    image: new URL("../assets/greek_salad.avif", import.meta.url).href,
  },
];