import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaPaw,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

const quickLinks = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "services", path: "/services" },
  { key: "events", path: "/events" },
];

const resources = [
  { key: "faq", path: "/#faq" },
  { key: "blogNews", path: "/events" },
  { key: "volunteer", path: "/contact" },
  { key: "supportCenter", path: "/contact" },
];

const mapAddress = "123 Safari Lane, Animal City";

const contacts = [
  {
    key: "address",
    icon: FaMapMarkerAlt,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      mapAddress
    )}`,
    external: true,
  },
  {
    key: "phone",
    icon: FaPhoneAlt,
    text: "+123 456 7890",
    href: "tel:+1234567890",
    ltr: true,
  },
  {
    key: "email",
    icon: FaEnvelope,
    text: "info@zooworld.org",
    href: "mailto:info@zooworld.org",
    ltr: true,
  },
];

const socials = [
  { icon: FaFacebookF, key: "facebook", link: "https://www.facebook.com" },
  { icon: FaTwitter, key: "twitter", link: "https://x.com" },
  { icon: FaInstagram, key: "instagram", link: "https://www.instagram.com" },
  { icon: FaLinkedin, key: "linkedin", link: "https://www.linkedin.com" },
];

const policies = [
  { key: "privacy", path: "/contact" },
  { key: "terms", path: "/contact" },
  { key: "cookies", path: "/contact" },
];

const linkClass =
  "group relative block w-fit py-1 ps-5 text-base leading-6 text-white lg:py-0.5 lg:leading-[26px]";

const dotClass =
  "absolute start-0 top-1/2 h-2 w-2 -translate-y-1/2 scale-0 rounded-full bg-[#fdc200] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100";

const textClass =
  "inline-block transition-transform duration-300 group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5 lg:group-hover:translate-x-[7px] rtl:lg:group-hover:-translate-x-[7px]";

const Heading = ({ title }) => (
  <div>
    <h3 className="text-lg font-semibold leading-7 text-white">{title}</h3>
    <span className="mt-1 block h-1 w-10 rounded-full bg-[#fdc200]" />
  </div>
);

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="relative w-full bg-gradient-to-br from-[#005f2d] to-[#006d3b]">
      <FaPaw className="pointer-events-none absolute start-4 top-3 rotate-[80deg] text-[34px] text-[#fdc200] sm:start-6 lg:start-8 lg:top-4 lg:text-[42px] rtl:rotate-[-80deg]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-y-9 px-4 pb-10 pt-14 sm:grid-cols-2 sm:gap-x-8 sm:px-6 lg:grid-cols-4 lg:gap-x-10 lg:px-8 lg:pb-12 lg:pt-16">
        <div data-aos="fade-up" className="sm:col-span-2 lg:col-span-1">
          <Link viewTransition to="/" className="group flex w-fit items-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-[#00a550] to-[#00793a] text-white shadow transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:scale-110 rtl:group-hover:translate-x-1.5">
              <FaPaw className="text-2xl" />
            </span>
            <span className="ms-3 text-[28px] font-bold text-[#fdc200] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:scale-105 rtl:group-hover:-translate-x-1.5">
              {t("brand")}
            </span>
          </Link>

          <p className="mt-4 max-w-md text-base leading-7 text-white/90 lg:mt-5 lg:leading-[26px]">
            {t("footer.about")}
          </p>

          <div className="mt-5 flex items-center gap-3 lg:gap-4">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.key}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(`footer.${social.key}`)}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00a550] text-lg text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#fdc200] hover:text-[#004d28]"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="100">
          <Heading title={t("footer.quickLinks")} />
          <ul className="mt-3 space-y-1 lg:mt-4 lg:space-y-2">
            {quickLinks.map((item) => (
              <li key={item.key}>
                <Link viewTransition to={item.path} className={linkClass}>
                  <span className={dotClass} />
                  <span className={textClass}>{t(`nav.${item.key}`)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <Heading title={t("footer.resources")} />
          <ul className="mt-3 space-y-1 lg:mt-4 lg:space-y-2">
            {resources.map((item) => (
              <li key={item.key}>
                <Link viewTransition to={item.path} className={linkClass}>
                  <span className={dotClass} />
                  <span className={textClass}>{t(`footer.${item.key}`)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="sm:col-span-2 lg:col-span-1"
        >
          <Heading title={t("footer.contactUs")} />
          <ul className="mt-3 space-y-1.5 lg:mt-4 lg:space-y-3.5">
            {contacts.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.key}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group flex w-fit max-w-full items-center gap-3 py-1.5 text-base text-white lg:py-0"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-base text-[#fdc200] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#fdc200] group-hover:text-[#004d28] sm:bg-white/10">
                      <Icon />
                    </span>
                    <span
                      dir={item.ltr ? "ltr" : undefined}
                      className="min-w-0 break-words transition-colors duration-300 group-hover:text-[#fdc200]"
                    >
                      {item.text || t(`footer.${item.key}`)}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-sm text-white sm:flex-row sm:px-6 sm:text-start lg:px-8 lg:py-5">
          <p>
            {t("footer.copyright", {
              year: new Date().getFullYear(),
              brand: t("brand"),
            })}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:gap-x-6">
            {policies.map((item) => (
              <Link viewTransition
                key={item.key}
                to={item.path}
                className="py-1 transition-colors duration-300 hover:text-[#fdc200]"
              >
                {t(`footer.${item.key}`)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;