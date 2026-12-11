import { useState, useEffect, useMemo } from "react";
import AOS from "aos";
import { FaInfoCircle, FaSortAmountDown, FaSortAmountUp } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import AnimalModal from "./animalmodal";

const categories = ["All", "Wild", "Farm"];

const animals = [
  {
    id: 1,
    title: "Camel",
    text: "Desert survivor known for endurance and strength.",
    price: 2500,
    type: "Wild",
    image: "/images/c1.jpeg",
    habitat: "Deserts",
    diet: "Herbivore",
    use: "Transport & milk",
    skill: "Endurance",
  },
  {
    id: 2,
    title: "Deer",
    text: "Graceful and fast herbivore found in forests.",
    price: 1800,
    type: "Wild",
    image: "/images/c2.jpeg",
    habitat: "Forests",
    diet: "Herbivore",
    use: "Display & conservation",
    skill: "Speed",
  },
  {
    id: 3,
    title: "Ostrich",
    text: "World’s largest bird, cannot fly but runs fast.",
    price: 2200,
    type: "Wild",
    image: "/images/c3.jpeg",
    habitat: "Savannas & deserts",
    diet: "Omnivore",
    use: "Display & education",
    skill: "Running",
  },
  {
    id: 4,
    title: "Dear",
    text: "Strong farm animal used for plowing.",
    price: 1500,
    type: "Farm",
    image: "/images/c4.jpeg",
    habitat: "Farms",
    diet: "Herbivore",
    use: "Plowing",
    skill: "Strength",
  },
  {
    id: 5,
    title: "Sheep",
    text: "Soft wool-producing animal.",
    price: 900,
    type: "Farm",
    image: "/images/c5.jpeg",
    habitat: "Grasslands & farms",
    diet: "Herbivore",
    use: "Wool & meat",
    skill: "Flocking",
  },
  {
    id: 6,
    title: "Dear",
    text: "Strong animal used in farming and milk production.",
    price: 3000,
    type: "Farm",
    image: "/images/c6.jpeg",
    habitat: "Farms & pastures",
    diet: "Herbivore",
    use: "Farming & milk",
    skill: "Strength",
  },
  {
    id: 7,
    title: "Dear",
    text: "Agile climber, useful for milk and meat.",
    price: 800,
    type: "Farm",
    image: "/images/c7.jpeg",
    habitat: "Mountains",
    diet: "Herbivore",
    use: "Milk & meat",
    skill: "Climbing",
  },
  {
    id: 8,
    title: "Wild Animal",
    text: "General wildlife species for display.",
    price: 2000,
    type: "Wild",
    image: "/images/c8.jpeg",
    habitat: "Wild habitats",
    diet: "Varies",
    use: "Display",
    skill: "Adaptability",
  },
];

const Collection = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sorted, setSorted] = useState(false);
  const [selected, setSelected] = useState(null);

  const list = useMemo(() => {
    const term = search.trim().toLowerCase();
    const filtered = animals.filter((animal) => {
      const matchesCategory = category === "All" || animal.type === category;
      const matchesSearch =
        term === "" ||
        animal.title.toLowerCase().includes(term) ||
        animal.text.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
    return sorted ? [...filtered].sort((a, b) => a.price - b.price) : filtered;
  }, [search, category, sorted]);

  useEffect(() => {
    const timer = setTimeout(() => AOS.refreshHard(), 50);
    return () => clearTimeout(timer);
  }, [list]);

  const SortIcon = sorted ? FaSortAmountUp : FaSortAmountDown;

  return (
    <section className="w-full bg-gray-50 py-10">
      <div className="mx-auto max-w-[1257px] px-4 sm:px-6 xl:px-0">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
          <h2
            data-aos="fade-up"
            className="text-2xl font-bold leading-tight text-black sm:text-3xl"
          >
            Animal Collection
          </h2>

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="h-[42px] min-w-0 flex-1 rounded border border-slate-800 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0f5a2e]/30 sm:w-[239px] sm:flex-none"
            />

            <div className="relative w-[102px] shrink-0">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-[42px] w-full cursor-pointer appearance-none rounded border border-slate-800 bg-white pl-3.5 pr-8 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0f5a2e]/30"
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <FiChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-sm text-slate-700" />
            </div>

            <button
              type="button"
              onClick={() => setSorted(!sorted)}
              aria-label="Sort by price"
              aria-pressed={sorted}
              className={`flex h-[42px] w-7 shrink-0 cursor-pointer items-center justify-center text-base transition-colors duration-300 hover:text-[#0f5a2e] ${
                sorted ? "text-[#0f5a2e]" : "text-black"
              }`}
            >
              <SortIcon />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((animal, index) => (
            <div
              key={animal.id}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => setSelected(animal)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(animal);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(0,0,0,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0f5a2e]"
              >
                <div className="h-[190px] shrink-0 overflow-hidden sm:h-[209px]">
                  <img
                    src={animal.image}
                    alt={animal.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 pt-5">
                  <h3 className="text-xl font-bold leading-7 text-black">
                    {animal.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-5 text-slate-600">
                    {animal.text}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <span className="text-base font-medium text-black">
                      ${animal.price}
                    </span>
                    <FaInfoCircle className="text-base text-black" />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {list.length === 0 && (
            <p className="col-span-full py-16 text-center text-base text-slate-500">
              No animals found
            </p>
          )}
        </div>
      </div>

      <AnimalModal animal={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default Collection;