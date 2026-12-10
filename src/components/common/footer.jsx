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

const resources = ["FAQ", "Blog & News", "Volunteer", "Support Center"];

const contacts = [
  { icon: FaMapMarkerAlt, text: "123 Safari Lane, Animal City" },
  { icon: FaPhoneAlt, text: "+123 456 7890" },
  { icon: FaEnvelope, text: "info@zooworld.org" },
];

const socials = [
  { icon: FaFacebookF, link: "#" },
  { icon: FaTwitter, link: "#" },
  { icon: FaInstagram, link: "#" },
  { icon: FaLinkedin, link: "#" },
];

const policies = ["Privacy Policy", "Terms of Service", "Cookie Policy"];

const linkClass =
  "group relative block w-fit pl-[17px] text-sm leading-[22px] text-white lg:pl-5 lg:text-[17px] lg:leading-[26px]";

const dotClass =
  "absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 scale-0 rounded-full bg-[#fdc200] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 lg:h-2 lg:w-2";

const textClass =
  "inline-block transition-transform duration-300 group-hover:translate-x-1.5 lg:group-hover:translate-x-[7px]";

const Heading = ({ title }) => (
  <div>
    <h3 className="text-[15px] font-semibold leading-[22px] text-white lg:text-lg lg:leading-[26px]">
      {title}
    </h3>
    <span className="mt-1 block h-[3.5px] w-[34px] rounded-full bg-[#fdc200] lg:mt-1.5 lg:h-1 lg:w-10" />
  </div>
);

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-br from-[#005f2d] to-[#006d3b]">
      <FaPaw className="pointer-events-none absolute -left-10 -top-5 rotate-[80deg] text-[80px] text-[#fdc200] lg:-left-12 lg:-top-6 lg:text-[95px]" />

      <div className="mx-auto grid max-w-[1666px] grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-11 lg:px-[31px] lg:py-16">
        <div data-aos="fade-up">
          <Link to="/" className="group flex w-fit items-center">
            <span className="flex h-[38px] w-[38px] items-center justify-center rounded-lg bg-gradient-to-br from-[#00a550] to-[#00793a] text-white shadow transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:scale-110 lg:h-11 lg:w-11">
              <FaPaw className="text-lg lg:text-2xl" />
            </span>
            <span className="ml-2.5 text-2xl font-bold text-[#fdc200] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:scale-105 lg:ml-3 lg:text-[29px]">
              City Zoo
            </span>
          </Link>

          <p className="mt-5 text-sm leading-[22px] text-white/90 lg:mt-6 lg:text-[17px] lg:leading-[26px]">
            Explore wildlife like never before. Join us in our mission to
            protect endangered species and provide education about the animal
            kingdom.
          </p>

          <div className="mt-5 flex items-center gap-3.5 lg:mt-6 lg:gap-4">
            {socials.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.link}
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#00a550] text-base text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#fdc200] hover:text-[#004d28] lg:h-10 lg:w-10 lg:text-lg"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="100">
          <Heading title="Quick Links" />
          <ul className="mt-[13px] space-y-[8.5px] lg:mt-[15px] lg:space-y-2.5">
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
          <ul className="mt-[13px] space-y-[8.5px] lg:mt-[15px] lg:space-y-2.5">
            {resources.map((name) => (
              <li key={name}>
                <a href="#" className={linkClass}>
                  <span className={dotClass} />
                  <span className={textClass}>{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-aos="fade-up" data-aos-delay="300">
          <Heading title="Contact Us" />
          <ul className="mt-[13px] space-y-3.5 lg:mt-[15px] lg:space-y-4">
            {contacts.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.text}
                  className="group flex w-fit cursor-pointer items-center gap-2.5 text-sm text-white lg:gap-3 lg:text-[17px]"
                >
                  <span className="flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-md bg-white/10 text-sm text-[#fdc200] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#fdc200] group-hover:text-[#004d28] lg:h-8 lg:w-8 lg:text-base">
                    <Icon />
                  </span>
                  <span className="break-all transition-colors duration-300 group-hover:text-[#fdc200]">
                    {item.text}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1226px] flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white sm:flex-row sm:px-6 lg:py-6 lg:text-sm xl:px-0">
          <p>© {new Date().getFullYear()} Zoo City. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:gap-x-6">
            {policies.map((name) => (
              <a
                key={name}
                href="#"
                className="transition-colors duration-300 hover:text-[#fdc200]"
              >
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
