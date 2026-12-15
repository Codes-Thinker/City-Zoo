import { storage } from "./storage";

const KEY = "animals";

const seed = [
  {
    id: "a_seed_1",
    nameEn: "Camel",
    nameAr: "الجمل",
    textEn: "Desert survivor known for endurance and strength.",
    textAr: "ناجٍ من الصحراء يشتهر بالتحمل والقوة.",
    price: 2500,
    type: "wild",
    image: "/images/c1.jpeg",
    habitat: "Deserts",
    habitatAr: "الصحارى",
    diet: "Herbivore",
    dietAr: "آكل أعشاب",
    use: "Transport & milk",
    useAr: "النقل والحليب",
    skill: "Endurance",
    skillAr: "التحمل",
    active: true,
    createdAt: "2025-01-01T00:00:01.000Z",
  },
  {
    id: "a_seed_2",
    nameEn: "Deer",
    nameAr: "الأيل",
    textEn: "Graceful and fast herbivore found in forests.",
    textAr: "حيوان عاشب رشيق وسريع يعيش في الغابات.",
    price: 1800,
    type: "wild",
    image: "/images/c2.jpeg",
    habitat: "Forests",
    habitatAr: "الغابات",
    diet: "Herbivore",
    dietAr: "آكل أعشاب",
    use: "Display & conservation",
    useAr: "العرض والحفاظ على البيئة",
    skill: "Speed",
    skillAr: "السرعة",
    active: true,
    createdAt: "2025-01-01T00:00:02.000Z",
  },
  {
    id: "a_seed_3",
    nameEn: "Ostrich",
    nameAr: "النعامة",
    textEn: "World’s largest bird, cannot fly but runs fast.",
    textAr: "أكبر طيور العالم، لا تطير لكنها تعدو بسرعة.",
    price: 2200,
    type: "wild",
    image: "/images/c3.jpeg",
    habitat: "Savannas & deserts",
    habitatAr: "السافانا والصحارى",
    diet: "Omnivore",
    dietAr: "آكل كل شيء",
    use: "Display & education",
    useAr: "العرض والتعليم",
    skill: "Running",
    skillAr: "الجري",
    active: true,
    createdAt: "2025-01-01T00:00:03.000Z",
  },
  {
    id: "a_seed_4",
    nameEn: "Dear",
    nameAr: "الثور",
    textEn: "Strong farm animal used for plowing.",
    textAr: "حيوان مزرعة قوي يُستخدم في الحراثة.",
    price: 1500,
    type: "farm",
    image: "/images/c4.jpeg",
    habitat: "Farms",
    habitatAr: "المزارع",
    diet: "Herbivore",
    dietAr: "آكل أعشاب",
    use: "Plowing",
    useAr: "الحراثة",
    skill: "Strength",
    skillAr: "القوة",
    active: true,
    createdAt: "2025-01-01T00:00:04.000Z",
  },
  {
    id: "a_seed_5",
    nameEn: "Sheep",
    nameAr: "الخروف",
    textEn: "Soft wool-producing animal.",
    textAr: "حيوان ينتج الصوف الناعم.",
    price: 900,
    type: "farm",
    image: "/images/c5.jpeg",
    habitat: "Grasslands & farms",
    habitatAr: "المراعي والمزارع",
    diet: "Herbivore",
    dietAr: "آكل أعشاب",
    use: "Wool & meat",
    useAr: "الصوف واللحم",
    skill: "Flocking",
    skillAr: "العيش في قطعان",
    active: true,
    createdAt: "2025-01-01T00:00:05.000Z",
  },
  {
    id: "a_seed_6",
    nameEn: "Dear",
    nameAr: "البقرة",
    textEn: "Strong animal used in farming and milk production.",
    textAr: "حيوان قوي يُستخدم في الزراعة وإنتاج الحليب.",
    price: 3000,
    type: "farm",
    image: "/images/c6.jpeg",
    habitat: "Farms & pastures",
    habitatAr: "المزارع والمروج",
    diet: "Herbivore",
    dietAr: "آكل أعشاب",
    use: "Farming & milk",
    useAr: "الزراعة والحليب",
    skill: "Strength",
    skillAr: "القوة",
    active: true,
    createdAt: "2025-01-01T00:00:06.000Z",
  },
  {
    id: "a_seed_7",
    nameEn: "Dear",
    nameAr: "الماعز",
    textEn: "Agile climber, useful for milk and meat.",
    textAr: "متسلق رشيق، مفيد للحصول على الحليب واللحم.",
    price: 800,
    type: "farm",
    image: "/images/c7.jpeg",
    habitat: "Mountains",
    habitatAr: "الجبال",
    diet: "Herbivore",
    dietAr: "آكل أعشاب",
    use: "Milk & meat",
    useAr: "الحليب واللحم",
    skill: "Climbing",
    skillAr: "التسلق",
    active: true,
    createdAt: "2025-01-01T00:00:07.000Z",
  },
  {
    id: "a_seed_8",
    nameEn: "Wild Animal",
    nameAr: "حيوان بري",
    textEn: "General wildlife species for display.",
    textAr: "نوع عام من الحياة البرية للعرض.",
    price: 2000,
    type: "wild",
    image: "/images/c8.jpeg",
    habitat: "Wild habitats",
    habitatAr: "الموائل البرية",
    diet: "Varies",
    dietAr: "متنوع",
    use: "Display",
    useAr: "العرض",
    skill: "Adaptability",
    skillAr: "القدرة على التكيف",
    active: true,
    createdAt: "2025-01-01T00:00:08.000Z",
  },
];

const ARABIC_KEYS = ["habitatAr", "dietAr", "useAr", "skillAr"];

const withArabic = (item) => {
  if (ARABIC_KEYS.every((key) => item[key] !== undefined)) return item;
  const base = seed.find((entry) => entry.id === item.id);
  const filled = { ...item };
  ARABIC_KEYS.forEach((key) => {
    if (filled[key] === undefined) filled[key] = base ? base[key] : "";
  });
  return filled;
};

const readAll = () => {
  const data = storage.get(KEY, null);
  if (data === null) {
    storage.set(KEY, seed);
    return seed;
  }
  return data.map(withArabic);
};

const write = (list) => {
  if (!storage.set(KEY, list)) throw new Error("saveFailed");
};

const clean = (data) => ({
  nameEn: data.nameEn.trim(),
  nameAr: data.nameAr.trim(),
  textEn: data.textEn.trim(),
  textAr: data.textAr.trim(),
  price: Number(data.price),
  type: data.type,
  image: data.image.trim(),
  habitat: data.habitat.trim(),
  habitatAr: data.habitatAr.trim(),
  diet: data.diet.trim(),
  dietAr: data.dietAr.trim(),
  use: data.use.trim(),
  useAr: data.useAr.trim(),
  skill: data.skill.trim(),
  skillAr: data.skillAr.trim(),
});

export const listAnimals = async () => [...readAll()];

export const getAnimal = async (id) =>
  readAll().find((item) => item.id === id) || null;

export const createAnimal = async (data) => {
  const animal = {
    id: `a_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    ...clean(data),
    active: true,
    createdAt: new Date().toISOString(),
  };
  write([...readAll(), animal]);
  return animal;
};

export const updateAnimal = async (id, data) => {
  const list = readAll();
  const target = list.find((item) => item.id === id);
  if (!target) throw new Error("notFound");
  const updated = { ...target, ...clean(data) };
  write(list.map((item) => (item.id === id ? updated : item)));
  return updated;
};

export const setAnimalActive = async (id, active) => {
  write(readAll().map((item) => (item.id === id ? { ...item, active } : item)));
};

export const deleteAnimal = async (id) => {
  write(readAll().filter((item) => item.id !== id));
};