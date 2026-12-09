import { useState, useEffect } from "react";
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
  "w-fit rounded-lg px-3.5 py-1.5 text-base font-medium text-white transition-all duration-300 hover:bg-[#fdc200] hover:text-[#004d28]";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".lang-dropdown")) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
          className={`block w-full cursor-pointer px-4 py-2.5 text-left text-sm font-medium transition-colors duration-200 hover:bg-[#006838] hover:text-white ${
            language === lang ? "bg-green-50 text-[#006838]" : "text-gray-700"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );

  const renderLanguage = (isMobile) => (
    <div className="lang-dropdown relative">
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

      {isMobile ? (
        <div
          className={`overflow-hidden transition-all duration-300 ${
            langOpen ? "mt-3 max-h-32" : "max-h-0"
          }`}
        >
          {languageList("w-40")}
        </div>
      ) : (
        <div
          className={`absolute left-0 top-full mt-3 w-40 shadow-xl transition-all duration-300 ${
            langOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0"
          }`}
        >
          {languageList("w-full")}
        </div>
      )}
    </div>
  );

  return (
    <header
      data-aos="fade-down"
      className="sticky top-0 z-50 w-full bg-[#006838] shadow-md"
    >
      <nav className="mx-auto flex h-[60px] max-w-[1920px] items-center justify-between px-4 sm:px-5">
        <Link to="/" className="group flex items-center">
          <span className="flex h-[38px] w-[38px] items-center justify-center rounded-lg bg-gradient-to-br from-[#00a550] to-[#00793a] text-white shadow transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:scale-110">
            <FaPaw className="text-lg" />
          </span>
          <span className="ml-2.5 text-xl font-bold text-[#fdc200] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:scale-105 sm:text-2xl">
            City Zoo
          </span>
        </Link>

        <div className="hidden items-center gap-2.5 lg:flex">
          {links.map((link) => (
            <NavLink key={link.name} to={link.path} className={pillClass}>
              {link.name}
            </NavLink>
          ))}
          {renderLanguage(false)}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden items-center gap-2 rounded-md bg-white px-3.5 py-1.5 text-base font-medium text-[#006838] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex"
          >
            <RiLoginCircleLine className="text-base" />
            Login
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="cursor-pointer text-2xl text-white lg:hidden"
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
        <div className="flex flex-col items-start gap-2 px-4 py-5 sm:px-5">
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
          {renderLanguage(true)}
          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex w-fit items-center gap-2 rounded-md bg-white px-3.5 py-1.5 text-base font-medium text-[#006838] sm:hidden"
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