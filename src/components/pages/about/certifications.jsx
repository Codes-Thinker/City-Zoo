const certificates = [
  {
    title: "Iranian Embassy Recognition",
    text: "Appreciation for excellence in hosting diplomatic visitors and environmental preservation.",
    image: "/images/certi1.jpeg",
  },
  {
    title: "Libyan Embassy Appreciation",
    text: "Commendation for hospitality and the protection of wildlife within the State of Qatar.",
    image: "/images/certi2.jpeg",
  },
  {
    title: "Bangladesh Embassy Honor",
    text: "Recognized for dedication to educational outreach and building a world-class zoo facility.",
    image: "/images/certi3.jpeg",
  },
  {
    title: "Embassy of the State of Eritrea",
    text: "Commendation from the Ambassador's Office for outstanding achievements in environmental leadership and international ISO certification.",
    image: "/images/certi4.jpeg",
  },
  {
    title: "Embassy of Nepal Letters",
    text: "Letter of Thanks for the warm hospitality extended to the Embassy family and for supporting the Nepali community in Qatar.",
    image: "/images/certi5.jpeg",
  },
  {
    title: "Military Attaché Office, Turkey",
    text: "Recognition from the Turkish Armed Forces for providing vital environmental awareness and education to the younger generation.",
    image: "/images/certi6.jpeg",
  },
];

const Certifications = () => {
  return (
    <section className="w-full bg-gray-50 pb-14 pt-10 sm:pb-20 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          <h2
            data-aos="fade-up"
            className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-[#1d5a2b] to-[#f0c010] bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-4 max-w-[700px] text-[15px] leading-6 text-slate-600 sm:mt-5 sm:text-base sm:leading-7 lg:text-lg"
          >
            A legacy of excellence recognized by international embassies and
            global institutions for our commitment to education and
            environmental conservation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:mt-[72px] lg:grid-cols-3 lg:gap-10">
          {certificates.map((item, index) => (
            <div
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 100}
            >
              <div className="group flex h-full flex-col rounded-3xl bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2.5 hover:shadow-[0_22px_45px_rgba(0,0,0,0.16)] sm:p-4">
                <div className="aspect-[3/4] w-full shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col items-center px-1 pb-3 pt-5 text-center sm:pb-4 sm:pt-6">
                  <h3 className="text-lg font-bold leading-7 text-slate-900 transition-colors duration-500 group-hover:text-[#0f5a2e] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-[15px] sm:leading-[23px]">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;