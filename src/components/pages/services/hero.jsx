const Hero = () => {
  return (
    <section className="relative flex h-[320px] w-full items-center justify-center overflow-hidden sm:h-[420px] lg:h-[527px]">
      <img
        src="/images/sostrich.jpeg"
        alt="Emus at Wild Zoo"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 mx-auto max-w-[1190px] px-4 pt-16 text-center sm:px-6 lg:pb-14 lg:pt-0">
        <h1
          data-aos="fade-up"
          className="text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-[68px]"
        >
          Welcome to <span className="text-[#00b140]">Wild Zoo</span>
        </h1>
        <p
          data-aos="fade-up"
          data-aos-delay="150"
          className="mt-3 text-base text-white sm:mt-4 sm:text-xl lg:mt-6 lg:text-[28px] lg:leading-9"
        >
          Explore & Shop for Wildlife Adventures
        </p>
      </div>
    </section>
  );
};

export default Hero;