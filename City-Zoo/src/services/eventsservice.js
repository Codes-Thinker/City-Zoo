import { storage } from "./storage";

const KEY = "events";

const seed = [
  {
    id: "e_seed_1",
    titleEn: "Penguin Feeding Show",
    titleAr: "عرض إطعام البطريق",
    subtitleEn: "Live Performance",
    subtitleAr: "عرض حي",
    textEn: "Watch adorable penguins being fed by our zookeepers. Fun for all ages!",
    textAr: "شاهد طيور البطريق اللطيفة وهي تُطعَم على يد مربّينا. متعة لجميع الأعمار!",
    category: "shows",
    date: "2025-09-15",
    hours: 2,
    image: "/images/ea1.avif",
    active: true,
    createdAt: "2025-01-01T00:00:01.000Z",
  },
  {
    id: "e_seed_2",
    titleEn: "Lion Roar Experience",
    titleAr: "تجربة زئير الأسد",
    subtitleEn: "Close-Up Adventure",
    subtitleAr: "مغامرة عن قرب",
    textEn: "Get close to the King of the Jungle in a safe, thrilling environment.",
    textAr: "اقترب من ملك الغابة في بيئة آمنة ومثيرة.",
    category: "encounters",
    date: "2025-09-20",
    hours: 2,
    image: "/images/ea2.jpg",
    active: true,
    createdAt: "2025-01-01T00:00:02.000Z",
  },
  {
    id: "e_seed_3",
    titleEn: "Giraffe Meet & Greet",
    titleAr: "لقاء الزرافات",
    subtitleEn: "Family Fun",
    subtitleAr: "متعة عائلية",
    textEn: "Feed and interact with our friendly giraffes. A perfect photo opportunity!",
    textAr: "أطعم زرافاتنا الودودة وتفاعل معها. فرصة مثالية لالتقاط الصور!",
    category: "encounters",
    date: "2025-09-25",
    hours: 2,
    image: "/images/ea3.jpg",
    active: true,
    createdAt: "2025-01-01T00:00:03.000Z",
  },
  {
    id: "e_seed_4",
    titleEn: "Aviary Bird Watching",
    titleAr: "مراقبة الطيور في القفص الكبير",
    subtitleEn: "Al Khor Park",
    subtitleAr: "حديقة الخور",
    textEn:
      "Explore an expansive aviary featuring peacocks, lovebirds, flamingos, parrots, and geese—a birdwatcher’s paradise!",
    textAr:
      "استكشف قفصًا واسعًا يضم الطواويس وطيور الحب والفلامنغو والببغاوات والإوز، جنة لمحبي مراقبة الطيور!",
    category: "encounters",
    date: "2025-10-10",
    hours: 2,
    image: "/images/ea4.webp",
    active: true,
    createdAt: "2025-01-01T00:00:04.000Z",
  },
  {
    id: "e_seed_5",
    titleEn: "Panda House Visit",
    titleAr: "زيارة بيت الباندا",
    subtitleEn: "Special Exhibit",
    subtitleAr: "معرض خاص",
    textEn:
      "Meet Suhail & Thuraya, Qatar’s first giant pandas at Al Khor—an exclusive and unforgettable experience.",
    textAr:
      "تعرّف على سهيل وثريا، أول باندا عملاقة في قطر بحديقة الخور، تجربة حصرية لا تُنسى.",
    category: "encounters",
    date: "2025-10-25",
    hours: 2,
    image: "/images/ea5.webp",
    active: true,
    createdAt: "2025-01-01T00:00:05.000Z",
  },
  {
    id: "e_seed_6",
    titleEn: "Zoo Funfair & Carnival",
    titleAr: "مهرجان وكرنفال الحديقة",
    subtitleEn: "Stalls, Rides & Games",
    subtitleAr: "أكشاك وألعاب وتسلية",
    textEn: "A full-day festival with food stalls, rides, live music, and clowns!",
    textAr: "مهرجان يمتد طوال اليوم مع أكشاك طعام وألعاب وموسيقى حية ومهرجين!",
    category: "carnivals",
    date: "2025-10-05",
    hours: 2,
    image: "/images/ea6.jpg",
    active: true,
    createdAt: "2025-01-01T00:00:06.000Z",
  },
  {
    id: "e_seed_7",
    titleEn: "Miniature Train Ride",
    titleAr: "رحلة القطار المصغّر",
    subtitleEn: "Family Fun",
    subtitleAr: "متعة عائلية",
    textEn:
      "Ride through beautiful green landscapes of Al Khor Park & Zoo on a charming mini train—perfect for families.",
    textAr:
      "تجوّل بين المناظر الخضراء الجميلة في حديقة الخور على متن قطار صغير ساحر، مثالي للعائلات.",
    category: "carnivals",
    date: "2025-10-12",
    hours: 2,
    image: "/images/ea7.jpg",
    active: true,
    createdAt: "2025-01-01T00:00:07.000Z",
  },
  {
    id: "e_seed_8",
    titleEn: "Zoo Museum Tour",
    titleAr: "جولة متحف الحديقة",
    subtitleEn: "Educational Exhibit",
    subtitleAr: "معرض تعليمي",
    textEn:
      "Tour the on-site museum at Al Khor Park to learn about local wildlife, conservation efforts, and the region’s ecosystem.",
    textAr:
      "زر المتحف الموجود في حديقة الخور لتتعرف على الحياة البرية المحلية وجهود الحفاظ على البيئة والنظام البيئي في المنطقة.",
    category: "carnivals",
    date: "2025-10-15",
    hours: 2,
    image: "/images/ea8.jpeg",
    active: true,
    createdAt: "2025-01-01T00:00:08.000Z",
  },
  {
    id: "e_seed_9",
    titleEn: "Baladna Farm Adventure",
    titleAr: "مغامرة مزرعة بلدنا",
    subtitleEn: "Animal Farm Experience",
    subtitleAr: "تجربة مزرعة الحيوانات",
    textEn:
      "Visit Baladna Park to meet cows, emus, wallabies, peacocks, and enjoy activities like ziplining, go-karts, and archery.",
    textAr:
      "زر متنزه بلدنا لتلتقي بالأبقار والإيمو والوالابي والطواويس، واستمتع بأنشطة مثل التزلج على الحبال وسيارات الكارتينغ والرماية.",
    category: "carnivals",
    date: "2025-10-20",
    hours: 2,
    image: "/images/ea9.jpg",
    active: true,
    createdAt: "2025-01-01T00:00:09.000Z",
  },
];

const readAll = () => {
  const data = storage.get(KEY, null);
  if (data === null) {
    storage.set(KEY, seed);
    return seed;
  }
  return data;
};

const write = (list) => {
  if (!storage.set(KEY, list)) throw new Error("saveFailed");
};

const clean = (data) => ({
  titleEn: data.titleEn.trim(),
  titleAr: data.titleAr.trim(),
  subtitleEn: data.subtitleEn.trim(),
  subtitleAr: data.subtitleAr.trim(),
  textEn: data.textEn.trim(),
  textAr: data.textAr.trim(),
  category: data.category,
  date: data.date,
  hours: Number(data.hours),
  image: data.image.trim(),
});

export const listEvents = async () => [...readAll()];

export const getEvent = async (id) =>
  readAll().find((item) => item.id === id) || null;

export const createEvent = async (data) => {
  const event = {
    id: `e_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    ...clean(data),
    active: true,
    createdAt: new Date().toISOString(),
  };
  write([...readAll(), event]);
  return event;
};

export const updateEvent = async (id, data) => {
  const list = readAll();
  const target = list.find((item) => item.id === id);
  if (!target) throw new Error("notFound");
  const updated = { ...target, ...clean(data) };
  write(list.map((item) => (item.id === id ? updated : item)));
  return updated;
};

export const setEventActive = async (id, active) => {
  write(readAll().map((item) => (item.id === id ? { ...item, active } : item)));
};

export const deleteEvent = async (id) => {
  write(readAll().filter((item) => item.id !== id));
};