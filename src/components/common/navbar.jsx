import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FaPaw } from "react-icons/fa";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { RiLoginCircleLine } from "react-icons/ri";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Events", path: "/events" },
  { name: "Contact", path: "/contact" },
];

const languages = ["English", "Arabic"];

const pillClass =
  "w-fit rounded-lg px-3 py-1.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#fdc200] hover:text-[#004d28] sm:px-3.5 sm:text-base lg:px-4 lg:py-2 lg:text-lg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [language, setLanguage] = useState("English");

  const handleLanguage = (lang) => {
    setLanguage(lang);
    setLangOpen(false);
  };

  const languageList = (extra) => (
    <div className={`overflow-hidden rounded-lg bg-white ${extra}`}>
      {languages.map((lang) => (
        <button
          key={lang}
          onClick={() => handleLanguage(lang)}
          className={`block w-full cursor-pointer px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 hover:bg-[#006838] hover:text-white lg:text-base ${
            language === lang ? "bg-green-50 text-[#006838]" : "text-gray-700"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );

  return (
    <header
      data-aos="fade-down"
      data-aos-once="true"
      className="sticky top-0 z-50 w-full bg-[#006838] shadow-md"
    >
      <nav className="mx-auto flex h-14 max-w-[1920px] items-center justify-between px-4 sm:h-16 sm:px-6 lg:h-[72px]">
        <Link to="/" className="group flex items-center">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#00a550] to-[#00793a] text-white shadow transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:scale-110 sm:h-10 sm:w-10 lg:h-11 lg:w-11">
            <FaPaw className="text-base sm:text-xl lg:text-2xl" />
          </span>
          <span className="ml-2 text-xl font-bold text-[#fdc200] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:scale-105 sm:ml-2.5 sm:text-2xl lg:ml-3 lg:text-[26px]">
            City Zoo
          </span>
        </Link>

        <div className="hidden items-center gap-3 lg:flex">
          {links.map((link) => (
            <NavLink key={link.name} to={link.path} className={pillClass}>
              {link.name}
            </NavLink>
          ))}

          <div className="group relative">
            <button
              className={`flex cursor-pointer items-center gap-1.5 group-hover:bg-[#fdc200] group-hover:text-[#004d28] ${pillClass}`}
            >
              Languages
              <FiChevronDown className="text-lg transition-transform duration-300 group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full w-44 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {languageList("shadow-xl")}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden items-center gap-2 rounded-md bg-white px-3.5 py-1.5 text-base font-medium text-[#006838] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex lg:px-4 lg:py-2 lg:text-lg"
          >
            <RiLoginCircleLine className="text-base lg:text-xl" />
            Login
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="cursor-pointer text-xl text-white sm:text-2xl lg:hidden"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden bg-[#005a30] transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[500px] border-t border-white/10" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-start gap-1.5 px-4 py-4 sm:gap-2 sm:px-6 sm:py-5">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={pillClass}
            >
              {link.name}
            </NavLink>
          ))}

          <div>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className={`flex cursor-pointer items-center gap-1.5 ${pillClass}`}
            >
              Languages
              <FiChevronDown
                className={`text-base transition-transform duration-300 ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                langOpen ? "mt-2 max-h-32" : "max-h-0"
              }`}
            >
              {languageList("w-40")}
            </div>
          </div>

          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex w-fit items-center gap-2 rounded-md bg-white px-3 py-1.5 text-sm font-medium text-[#006838] sm:hidden"
          >
            <RiLoginCircleLine className="text-base" />
            Login
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
