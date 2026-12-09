const columns = [
  {
    middle: false,
    images: [
      { src: "/images/gcamel.jpeg", alt: "Camel at the zoo" },
      { src: "/images/gmonkey.jpeg", alt: "Marmoset monkey" },
      { src: "/images/gdear.jpeg", alt: "Mouflon rams on a hill" },
    ],
  },
  {
    middle: true,
    images: [
      { src: "/images/gdeers.jpeg", alt: "Gazelles in their enclosure" },
      { src: "/images/gduck.jpeg", alt: "Shaded zoo pathway" },
    ],
  },
  {
    middle: false,
    images: [
      { src: "/images/goxeo.jpeg", alt: "Arabian oryx herd" },
      { src: "/images/goxea.jpeg", alt: "Gazelles behind a fence" },
      { src: "/images/goxe.jpeg", alt: "Ibex on rocky ground" },
    ],
  },
];

const Gallery = () => {
  return (
    <section className="w-full bg-gray-50 py-12 lg:py-14">
      <div className="mx-auto max-w-[1128px] px-4 sm:px-6 lg:px-0">
        <div
          data-aos="fade-up"
          className="w-fit rounded-full bg-[#d9f9e4] px-3.5 py-2 text-sm font-semibold uppercase tracking-wider text-[#0a6a30] lg:px-4 lg:py-2.5 lg:text-base"
        >
          Gallery
        </div>

        <h2
          data-aos="fade-up"
          data-aos-delay="100"
          className="mt-2.5 text-2xl font-bold leading-tight text-[#0b4f27] sm:text-3xl lg:mt-3 lg:text-4xl"
        >
          Explore Our Animal Gallery
        </h2>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-3 max-w-[570px] text-sm leading-5 text-slate-600 lg:mt-4 lg:max-w-[680px] lg:text-[17px] lg:leading-6"
        >
          Step into the wild and discover the beauty of nature’s most
          fascinating creatures. Our gallery showcases animals from across the
          world, each captured in stunning detail to bring their charm and
          character closer to you.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {columns.map((column, colIndex) => (
            <div
              key={colIndex}
              className={`contents lg:flex lg:flex-col lg:gap-6 ${
                column.middle ? "lg:justify-center" : ""
              }`}
            >
              {column.images.map((image) => (
                <div
                  key={image.src}
                  data-aos="fade-up"
                  data-aos-delay={colIndex * 100}
                  className={`group aspect-[7/5] overflow-hidden rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.10)] lg:rounded-[20px] ${
                    column.middle ? "lg:aspect-[5/4]" : ""
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div data-aos="fade-up" className="mt-14 flex justify-center lg:mt-16">
          <button className="cursor-pointer rounded-full bg-gradient-to-b from-[#1f6a2a] to-[#f5c10e] px-7 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:px-8 lg:py-3 lg:text-base">
            Load More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;