import { Link } from "react-router-dom";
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
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Events", path: "/events" },
];

const resources = [
  { name: "FAQ", path: "/#faq" },
  { name: "Blog & News", path: "/events" },
  { name: "Volunteer", path: "/contact" },
  { name: "Support Center", path: "/contact" },
];

const address = "123 Safari Lane, Animal City";

const contacts = [
  {
    icon: FaMapMarkerAlt,
    text: address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      address
    )}`,
    external: true,
  },
  { icon: FaPhoneAlt, text: "+123 456 7890", href: "tel:+1234567890" },
  {
    icon: FaEnvelope,
    text: "info@zooworld.org",
    href: "mailto:info@zooworld.org",
  },
];

const socials = [
  { icon: FaFacebookF, name: "Facebook", link: "https://www.facebook.com" },
  { icon: FaTwitter, name: "Twitter", link: "https://x.com" },
  { icon: FaInstagram, name: "Instagram", link: "https://www.instagram.com" },
  { icon: FaLinkedin, name: "LinkedIn", link: "https://www.linkedin.com" },
];

const policies = [
  { name: "Privacy Policy", path: "/contact" },
  { name: "Terms of Service", path: "/contact" },
  { name: "Cookie Policy", path: "/contact" },
];

const linkClass =
  "group relative block w-fit py-1 pl-5 text-base leading-6 text-white lg:py-0.5 lg:leading-[26px]";

const dotClass =
  "absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 scale-0 rounded-full bg-[#fdc200] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100";

const textClass =
  "inline-block transition-transform duration-300 group-hover:translate-x-1.5 lg:group-hover:translate-x-[7px]";

const Heading = ({ title }) => (
  <div>
    <h3 className="text-lg font-semibold leading-7 text-white">{title}</h3>
    <span className="mt-1 block h-1 w-10 rounded-full bg-[#fdc200]" />
  </div>
);

const Footer = () => {
  return (
    <footer className="relative w-full bg-gradient-to-br from-[#005f2d] to-[#006d3b]">
      <FaPaw className="pointer-events-none absolute left-4 top-3 rotate-[80deg] text-[34px] text-[#fdc200] sm:left-6 lg:left-8 lg:top-4 lg:text-[42px]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-y-9 px-4 pb-10 pt-14 sm:grid-cols-2 sm:gap-x-8 sm:px-6 lg:grid-cols-4 lg:gap-x-10 lg:px-8 lg:pb-12 lg:pt-16">
        <div data-aos="fade-up" className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="group flex w-fit items-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-[#00a550] to-[#00793a] text-white shadow transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:scale-110">
              <FaPaw className="text-2xl" />
            </span>
            <span className="ml-3 text-[28px] font-bold text-[#fdc200] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:scale-105">
              City Zoo
            </span>
          </Link>

          <p className="mt-4 max-w-md text-base leading-7 text-white/90 lg:mt-5 lg:leading-[26px]">
            Explore wildlife like never before. Join us in our mission to
            protect endangered species and provide education about the animal
            kingdom.
          </p>

          <div className="mt-5 flex items-center gap-3 lg:gap-4">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00a550] text-lg text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#fdc200] hover:text-[#004d28]"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="100">
          <Heading title="Quick Links" />
          <ul className="mt-3 space-y-1 lg:mt-4 lg:space-y-2">
            {quickLinks.map((item) => (
              <li key={item.name}>
                <Link to={item.path} className={linkClass}>
                  <span className={dotClass} />
                  <span className={textClass}>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <Heading title="Resources" />
          <ul className="mt-3 space-y-1 lg:mt-4 lg:space-y-2">
            {resources.map((item) => (
              <li key={item.name}>
                <Link to={item.path} className={linkClass}>
                  <span className={dotClass} />
                  <span className={textClass}>{item.name}</span>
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
          <Heading title="Contact Us" />
          <ul className="mt-3 space-y-1.5 lg:mt-4 lg:space-y-3.5">
            {contacts.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.text}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group flex w-fit max-w-full items-center gap-3 py-1.5 text-base text-white lg:py-0"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-base text-[#fdc200] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#fdc200] group-hover:text-[#004d28] sm:bg-white/10">
                      <Icon />
                    </span>
                    <span className="min-w-0 break-words transition-colors duration-300 group-hover:text-[#fdc200]">
                      {item.text}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-sm text-white sm:flex-row sm:px-6 sm:text-left lg:px-8 lg:py-5">
          <p>© {new Date().getFullYear()} City Zoo. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:gap-x-6">
            {policies.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="py-1 transition-colors duration-300 hover:text-[#fdc200]"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;