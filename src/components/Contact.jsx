const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-zinc-950 py-32"
    >
      {/* Background Glow */}
      <div
        className="float pointer-events-none absolute left-1/2 top-1/2 
        h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 
        rounded-full bg-white/[0.03] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6">

        <div
          className="rounded-[2rem] border border-white/10 bg-zinc-900 
          px-6 py-16 text-center transition duration-500 
          hover:border-white/15 md:px-12 md:py-24"
        >

          {/* Label */}
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Let's Work Together
          </p>

          {/* Heading */}
          <h2
            className="mx-auto mt-6 max-w-4xl text-5xl font-bold 
            leading-tight tracking-tight md:text-7xl"
          >
            Have a project in mind?

            <span
              className="shimmer block bg-gradient-to-r from-zinc-300 
              via-zinc-500 to-zinc-300 bg-clip-text text-transparent"
            >
              Let's build it.
            </span>
          </h2>

          {/* Description */}
          <p
            className="mx-auto mt-7 max-w-2xl text-lg leading-8 
            text-zinc-500"
          >
            Whether you need a new business website, a landing page,
            or a complete redesign, let's discuss what you're looking
            to build.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">

            {/* Email */}
            <a
              href="mailto:sagarmotekar973@gmail.com?subject=Website Project Inquiry"
              className="rounded-full bg-white px-7 py-3.5 font-medium 
              text-zinc-950 transition duration-300 
              hover:-translate-y-0.5 hover:bg-zinc-200 hover:shadow-xl"
            >
              Start a Conversation ↗
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/sagar-motekar-514650258/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-7 py-3.5 
              font-medium text-white transition duration-300 
              hover:-translate-y-0.5 hover:border-white/40"
            >
              Connect on LinkedIn
            </a>

          </div>

          {/* Contact Details */}
          <div
            className="mt-12 flex flex-col items-center gap-3 
            text-sm text-zinc-600"
          >

            {/* Email */}
            <a
              href="mailto:sagarmotekar973@gmail.com"
              className="transition duration-300 hover:text-white"
            >
              sagarmotekar973@gmail.com
            </a>

            {/* Location */}
            <span>
              Pune, Maharashtra · Available for freelance projects
            </span>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact