const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-zinc-950 pt-28 sm:pt-32"
    >
      {/* Background Glow */}
      <div
        className="float pointer-events-none absolute left-1/2 top-20 
        h-64 w-64 -translate-x-1/2 rounded-full bg-white/5 blur-3xl 
        sm:h-80 sm:w-80 md:h-96 md:w-96"
      />

      <div
        className="fade-up relative mx-auto flex min-h-[calc(100vh-7rem)] 
        max-w-7xl flex-col justify-center px-5 py-16 
        sm:px-6 sm:py-20"
      >
        {/* Availability */}
        <div className="mb-7 flex items-center gap-3 sm:mb-8">

          <span className="relative flex h-3 w-3 shrink-0">
            <span
              className="absolute inline-flex h-full w-full animate-ping 
              rounded-full bg-emerald-400 opacity-50"
            />

            <span
              className="relative inline-flex h-3 w-3 rounded-full 
              bg-emerald-400"
            />
          </span>

          <span className="text-xs text-zinc-400 sm:text-sm">
            Available for freelance projects
          </span>

        </div>

        {/* Main Heading */}
        <h1
          className="max-w-6xl text-[3.25rem] font-bold leading-[0.95] 
          tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          I build websites

          <span
            className="shimmer block bg-gradient-to-r from-zinc-300 
            via-zinc-500 to-zinc-300 bg-clip-text text-transparent"
          >
            that help businesses
          </span>

          grow.
        </h1>

        {/* Description */}
        <p
          className="mt-7 max-w-2xl text-base leading-7 text-zinc-400 
          sm:mt-8 sm:text-lg sm:leading-8 md:text-xl"
        >
          I'm Sagar Motekar, a freelance web developer creating modern,
          responsive websites that help businesses build trust, reach
          more customers, and grow online.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap">

          {/* Primary */}
          <a
            href="#work"
            className="rounded-full bg-white px-7 py-3.5 text-center 
            font-medium text-zinc-950 transition duration-300 
            hover:-translate-y-0.5 hover:bg-zinc-200 hover:shadow-xl"
          >
            View My Work
          </a>

          {/* Secondary */}
          <a
            href="#contact"
            className="rounded-full border border-white/20 px-7 py-3.5 
            text-center font-medium text-white transition duration-300 
            hover:-translate-y-0.5 hover:border-white/50"
          >
            Let's Talk ↗
          </a>

        </div>

        {/* Tech Stack */}
        <div className="mt-16 border-t border-white/10 pt-6 sm:mt-20">

          <p
            className="mb-4 text-[10px] uppercase tracking-[0.25em] 
            text-zinc-600 sm:text-xs"
          >
            Built with
          </p>

          <div
            className="flex flex-wrap gap-x-5 gap-y-3 text-xs 
            text-zinc-500 sm:gap-x-8 sm:text-sm"
          >

            <span className="transition duration-300 hover:text-white">
              React.js
            </span>

            <span className="transition duration-300 hover:text-white">
              JavaScript
            </span>

            <span className="transition duration-300 hover:text-white">
              Node.js
            </span>

            <span className="transition duration-300 hover:text-white">
              Express.js
            </span>

            <span className="transition duration-300 hover:text-white">
              MongoDB
            </span>

            <span className="transition duration-300 hover:text-white">
              Java
            </span>

            <span className="transition duration-300 hover:text-white">
              Spring Boot
            </span>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Hero