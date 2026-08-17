const projects = [
  {
    title: 'Urban Brew Café',
    category: 'Business Website',
    description:
      'A modern responsive website created for a fictional café business, featuring a menu, gallery, testimonials, contact form and WhatsApp integration.',
    technologies: ['React', 'Tailwind CSS', 'Formspree', 'Vercel'],
    url: 'https://urban-brew-cafe-orpin.vercel.app',
  },
]

const Projects = () => {
  return (
    <section
      id="work"
      className="bg-zinc-900 py-20 sm:py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Selected Work
            </p>

            <h2
              className="mt-5 text-4xl font-bold leading-tight 
              tracking-tight sm:text-5xl md:text-6xl"
            >
              A few things

              <span className="block text-zinc-500">
                I've built.
              </span>
            </h2>

          </div>

          <p
            className="max-w-md text-sm leading-7 text-zinc-500 
            sm:text-base"
          >
            Real projects, experiments and client-ready work
            that demonstrate how I approach design and development.
          </p>

        </div>

        {/* Projects */}
        <div className="mt-12 sm:mt-16">

          {projects.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-[2rem] border border-white/10 
              bg-zinc-950 transition duration-500 
              hover:border-white/20 hover:shadow-2xl"
            >

              {/* Project Visual */}
              <div
                className="relative min-h-[320px] overflow-hidden 
                bg-gradient-to-br from-stone-700 via-stone-800 to-black 
                p-5 sm:min-h-[380px] sm:p-8 md:min-h-[420px] md:p-12"
              >

                {/* Decorative Browser */}
                <div
                  className="absolute inset-x-5 top-5 overflow-hidden 
                  rounded-xl border border-white/10 bg-zinc-900 shadow-2xl 
                  sm:inset-x-8 sm:top-8 md:inset-x-16 md:top-12"
                >

                  {/* Browser Header */}
                  <div
                    className="flex items-center gap-1.5 border-b 
                    border-white/10 px-3 py-2.5 sm:gap-2 sm:px-4 sm:py-3"
                  >

                    <span className="h-2 w-2 rounded-full bg-zinc-600 sm:h-2.5 sm:w-2.5" />

                    <span className="h-2 w-2 rounded-full bg-zinc-600 sm:h-2.5 sm:w-2.5" />

                    <span className="h-2 w-2 rounded-full bg-zinc-600 sm:h-2.5 sm:w-2.5" />

                    <div className="ml-2 h-5 flex-1 rounded-md bg-zinc-800 sm:ml-4 sm:h-6" />

                  </div>

                  {/* Website Preview */}
                  <div className="grid min-h-[220px] grid-cols-2 sm:min-h-[260px] md:min-h-[300px]">

                    {/* Left Preview */}
                    <div
                      className="flex flex-col justify-center 
                      bg-stone-800 p-4 sm:p-6 md:p-10"
                    >

                      <span
                        className="text-[9px] uppercase tracking-[0.15em] 
                        text-stone-400 sm:text-xs sm:tracking-[0.2em]"
                      >
                        Café & Bakery
                      </span>

                      <h3
                        className="mt-2 text-2xl font-bold text-white 
                        sm:mt-3 sm:text-3xl md:text-5xl"
                      >
                        Fresh.

                        <span className="block text-stone-400">
                          Simple.
                        </span>
                      </h3>

                      <div className="mt-4 h-1.5 w-16 rounded-full bg-stone-600 sm:mt-6 sm:h-2 sm:w-24" />

                      <div className="mt-2 h-1.5 w-24 rounded-full bg-stone-700 sm:mt-3 sm:h-2 sm:w-40" />

                    </div>

                    {/* Right Preview */}
                    <div className="bg-stone-700" />

                  </div>

                </div>

              </div>

              {/* Project Information */}
              <div
                className="grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_auto] 
                md:gap-10 md:p-12"
              >

                <div>

                  {/* Category */}
                  <div className="flex items-center gap-3">

                    <span className="text-sm text-zinc-600">
                      01
                    </span>

                    <span className="text-sm text-zinc-500">
                      {project.category}
                    </span>

                  </div>

                  {/* Title */}
                  <h3
                    className="mt-4 text-3xl font-bold 
                    sm:mt-5 sm:text-4xl"
                  >
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="mt-4 max-w-2xl text-sm leading-7 
                    text-zinc-500 sm:mt-5 sm:text-base"
                  >
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2 sm:mt-7">

                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/10 
                        px-3 py-1.5 text-[11px] text-zinc-500 
                        transition duration-300 hover:border-white/20 
                        hover:text-zinc-300 sm:text-xs"
                      >
                        {technology}
                      </span>
                    ))}

                  </div>

                </div>

                {/* Link */}
                <div className="md:self-end">

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center 
                    justify-center gap-3 rounded-full bg-white 
                    px-6 py-3.5 text-sm font-medium text-zinc-950 
                    transition duration-300 hover:-translate-y-0.5 
                    hover:bg-zinc-200 hover:shadow-xl sm:w-auto"
                  >
                    View Live Website

                    <span>↗</span>
                  </a>

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Projects