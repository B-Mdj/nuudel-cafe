import type { MenuCategory, MenuItem } from "./types";

export const menu: readonly MenuCategory[] = [
  {
    id: "classics",
    name: { mn: "Монгол хоол", en: "Mongolian classics" },
    items: [
      {
        id: "buuz",
        name: { mn: "Бууз (6 ш)", en: "Buuz (6 pcs)" },
        description: {
          mn: "Гараар чимхсэн, шүүслэг махтай жигнэсэн бууз.",
          en: "Hand-pinched steamed dumplings with a juicy meat filling.",
        },
        price: 13_000,
        tag: "popular",
      },
      {
        id: "khuushuur",
        name: { mn: "Хуушуур (2 ш)", en: "Khuushuur (2 pcs)" },
        description: {
          mn: "Шаржигнасан гадартай, халуунаар нь идэх махан хуушуур.",
          en: "Crisp, golden fried meat pastries, served hot.",
        },
        price: 11_000,
      },
      {
        id: "tsuivan",
        name: { mn: "Цуйван", en: "Tsuivan" },
        description: {
          mn: "Гар гурил, мах, улирлын ногоотой жигнэж хуурсан цуйван.",
          en: "Hand-cut noodles steamed and fried with meat and seasonal vegetables.",
        },
        price: 16_500,
        tag: "popular",
      },
      {
        id: "guriltai-shul",
        name: { mn: "Гурилтай шөл", en: "Guriltai shul" },
        description: {
          mn: "Удаан буцалгасан махны шөл, гараар хэрчсэн гурилтай.",
          en: "Slow-simmered meat broth with hand-cut noodles.",
        },
        price: 14_000,
      },
      {
        id: "bansh-milk-tea",
        name: { mn: "Банштай цай", en: "Bansh in milk tea" },
        description: {
          mn: "Сүүтэй цайнд чанасан жижиг банш. Хүйтэн өдөр дулаацуулна.",
          en: "Small dumplings simmered in salted milk tea. Made for cold days.",
        },
        price: 12_000,
      },
    ],
  },
  {
    id: "bakery",
    name: { mn: "Боов, амттан", en: "Bakery" },
    items: [
      {
        id: "boortsog",
        name: { mn: "Боорцог", en: "Boortsog" },
        description: {
          mn: "Өглөө бүр шинээр хайрсан боорцог, өрөмтэй.",
          en: "Golden fried dough, made fresh every morning and served with clotted cream.",
        },
        price: 4_000,
      },
      {
        id: "sea-buckthorn-cheesecake",
        name: { mn: "Чацарганатай чийзкейк", en: "Sea buckthorn cheesecake" },
        description: {
          mn: "Зөөлөн чийзкейк, дээр нь исгэлэн чацарганы соустай.",
          en: "Creamy cheesecake under a tart sea buckthorn glaze.",
        },
        price: 11_000,
        tag: "new",
      },
      {
        id: "aaruul-ice-cream",
        name: { mn: "Ааруултай зайрмаг", en: "Aaruul ice cream" },
        description: {
          mn: "Үйрүүлсэн ааруултай сүүн зайрмаг. Чихэрлэг бөгөөд исгэлэн.",
          en: "Milk ice cream with crumbled dried curd. Sweet with a sour edge.",
        },
        price: 8_000,
        tag: "new",
      },
    ],
  },
  {
    id: "drinks",
    name: { mn: "Уух зүйл", en: "Drinks" },
    items: [
      {
        id: "milk-tea",
        name: { mn: "Сүүтэй цай", en: "Milk tea" },
        description: {
          mn: "Бага зэрэг давстай, халуун. Яг гэрийнх шиг.",
          en: "Hot and lightly salted, just like at home.",
        },
        price: 3_500,
        tag: "popular",
      },
      {
        id: "sea-buckthorn-juice",
        name: { mn: "Чацарганы шүүс", en: "Sea buckthorn juice" },
        description: {
          mn: "Увсын чацарганаар хийсэн. Халуун, хүйтний аль нь ч болно.",
          en: "Made with sea buckthorn from Uvs, served hot or cold.",
        },
        price: 7_000,
      },
      {
        id: "latte",
        name: { mn: "Латте", en: "Latte" },
        description: {
          mn: "Давхар эспрессо, зөөлөн хөөсрүүлсэн сүүтэй.",
          en: "Double espresso with silky steamed milk.",
        },
        price: 8_500,
      },
      {
        id: "americano",
        name: { mn: "Американо", en: "Americano" },
        description: {
          mn: "Давхар эспрессо, халуун ус. Энгийн бөгөөд тод амттай.",
          en: "Double espresso and hot water. Simple and bright.",
        },
        price: 6_500,
      },
    ],
  },
];

const itemsById: ReadonlyMap<string, MenuItem> = new Map(
  menu.flatMap((category) => category.items).map((item) => [item.id, item]),
);

export function findMenuItem(id: string): MenuItem | undefined {
  return itemsById.get(id);
}
