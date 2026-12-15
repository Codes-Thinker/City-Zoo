import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import enCommon from "./en/common.json";
import arCommon from "./ar/common.json";
import enHome from "./en/home.json";
import arHome from "./ar/home.json";
import enAbout from "./en/about.json";
import arAbout from "./ar/about.json";
import enServices from "./en/services.json";
import arServices from "./ar/services.json";
import enEvents from "./en/events.json";
import arEvents from "./ar/events.json";
import enContact from "./en/contact.json";
import arContact from "./ar/contact.json";
import enAuth from "./en/auth.json";
import arAuth from "./ar/auth.json";
import enAdmin from "./en/admin.json";
import arAdmin from "./ar/admin.json";

const en = { ...enCommon, ...enHome, ...enAbout, ...enServices, ...enEvents, ...enContact, ...enAuth, ...enAdmin };
const ar = { ...arCommon, ...arHome, ...arAbout, ...arServices, ...arEvents, ...arContact, ...arAuth, ...arAdmin };

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    fallbackLng: "en",
    supportedLngs: ["en", "ar"],
    load: "languageOnly",
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
  });

export default i18n;