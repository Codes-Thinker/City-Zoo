import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import AOS from "aos";
import { FaInfoCircle, FaSortAmountDown, FaSortAmountUp } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import AnimalModal from "./animalmodal";
import useDir from "../../../i18n/usedir";
import { listAnimals } from "../../../services/animalsservice";

const categories = [
  { id: "all", key: "All" },
  { id: "wild", key: "Wild" },
  { id: "farm", key: "Farm" },
];

const pick = (isRtl, ar, en) => (isRtl && ar ? ar : en);

const Collection = () => {
  const { t } = useTranslation();
  const { isRtl } = useDir();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sorted, setSorted] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let active = true;
    listAnimals().then((data) => {
      if (!active) return;
      setRows(data.filter((animal) => animal.active));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const all = useMemo(
    () =>
      rows.map((animal) => ({
        id: animal.id,
        type: animal.type,
        price: animal.price,
        image: animal.image,
        title: pick(isRtl, animal.nameAr, animal.nameEn),
        text: pick(isRtl, animal.textAr, animal.textEn),
        habitat: pick(isRtl, animal.habitatAr, animal.habitat),
        diet: pick(isRtl, animal.dietAr, animal.diet),
        use: pick(isRtl, animal.useAr, animal.use),
        skill: pick(isRtl, animal.skillAr, animal.skill),
      })),
    [rows, isRtl]
  );

  const list = useMemo(() => {
    const term = search.trim().toLowerCase();
    const filtered = all.filter((animal) => {
      const matchesCategory = category === "all" || animal.type === category;
      const matchesSearch =
        term === "" ||
        animal.title.toLowerCase().includes(term) ||
        animal.text.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
    return sorted ? [...filtered].sort((a, b) => a.price - b.price) : filtered;
  }, [all, search, category, sorted]);

  useEffect(() => {
    const timer = setTimeout(() => AOS.refreshHard(), 50);
    return () => clearTimeout(timer);
  }, [list, loading]);

  const SortIcon = sorted ? FaSortAmountUp : FaSortAmountDown;
  const selectedAnimal = selected
    ? all.find((animal) => animal.id === selected) || null
    : null;

  return (
    <section className="w-full bg-gray-50 py-10">
      <div className="mx-auto max-w-[1257px] px-4 sm:px-6 xl:px-0">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
          <h2
            data-aos="fade-up"
            className="text-2xl font-bold leading-tight text-black rtl:leading-snug sm:text-3xl"
          >
            {t("services.collection.heading")}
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
              placeholder={t("services.collection.search")}
              className="h-[42px] min-w-0 flex-1 rounded border border-slate-800 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0f5a2e]/30 sm:w-[239px] sm:flex-none"
            />

            <div className="relative w-[102px] shrink-0">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-[42px] w-full cursor-pointer appearance-none rounded border border-slate-800 bg-white ps-3.5 pe-8 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0f5a2e]/30"
              >
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {t(`services.collection.categories.${item.key}`)}
                  </option>
                ))}
              </select>
              <FiChevronDown className="pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 text-sm text-slate-700" />
            </div>

            <button
              type="button"
              onClick={() => setSorted(!sorted)}
              aria-label={t("services.collection.sortLabel")}
              aria-pressed={sorted}
              className={`flex h-[42px] w-7 shrink-0 cursor-pointer items-center justify-center text-base transition-colors duration-300 hover:text-[#0f5a2e] ${
                sorted ? "text-[#0f5a2e]" : "text-black"
              }`}
            >
              <SortIcon />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <span className="h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-[#0b6a35]" />
          </div>
        ) : (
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
                  onClick={() => setSelected(animal.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(animal.id);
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
                    <h3 className="text-xl font-bold leading-7 text-black rtl:leading-8">
                      {animal.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-5 text-slate-600 rtl:leading-6">
                      {animal.text}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <span
                        dir="ltr"
                        className="text-base font-medium text-black"
                      >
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
                {t("services.collection.empty")}
              </p>
            )}
          </div>
        )}
      </div>

      <AnimalModal
        animal={selectedAnimal}
        onClose={() => setSelected(null)}
      />
    </section>
  );
};

export default Collection;