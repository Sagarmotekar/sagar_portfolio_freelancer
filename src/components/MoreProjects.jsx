const projects = [
  {
    number: '02',
    category: 'Fitness',
    title: 'Forge Fitness',
    description:
      'A bold fitness studio website focused on memberships, classes, trainers and lead generation.',
    technologies: ['React', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    number: '03',
    category: 'Beauty & Wellness',
    title: 'Luma Studio',
    description:
      'A premium salon website designed to showcase services, pricing, gallery and appointment enquiries.',
    technologies: ['React', 'JavaScript', 'Responsive UI'],
  },
  {
    number: '04',
    category: 'Education',
    title: 'BrightPath Academy',
    description:
      'A modern coaching institute website featuring courses, results, testimonials and enquiry forms.',
    technologies: ['React', 'Tailwind CSS', 'Forms'],
  },
]

const MoreProjects = () => {
  return (
    <section className="bg-zinc-900 pb-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-5 md:grid-cols-3">

          {projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 transition duration-300 hover:-translate-y-1 hover:border-white/20"
            >

              {/* Project Visual */}
              <div className="relative flex h-64 items-end overflow-hidden bg-gradient-to-br from-zinc-800 to-black p-7">

                <div className="absolute right-6 top-6 text-sm text-zinc-600">
                  {project.number}
                </div>

                {/* Decorative UI */}
                <div className="absolute left-7 right-7 top-7 rounded-xl border border-white/10 bg-zinc-900/80 p-4">

                  <div className="flex gap-2">
                    <span className="h-2 w-2 rounded-full bg-zinc-600" />
                    <span className="h-2 w-2 rounded-full bg-zinc-600" />
                    <span className="h-2 w-2 rounded-full bg-zinc-600" />
                  </div>

                  <div className="mt-5 h-3 w-2/3 rounded bg-zinc-700" />
                  <div className="mt-3 h-2 w-full rounded bg-zinc-800" />
                  <div className="mt-2 h-2 w-5/6 rounded bg-zinc-800" />

                  <div className="mt-5 flex gap-2">
                    <div className="h-10 w-20 rounded-lg bg-zinc-800" />
                    <div className="h-10 w-20 rounded-lg bg-zinc-800" />
                  </div>

                </div>

                <span className="relative z-10 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-xs text-zinc-400 backdrop-blur">
                  {project.category}
                </span>

              </div>

              {/* Content */}
              <div className="p-7">

                <h3 className="text-2xl font-semibold transition group-hover:text-zinc-300">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-zinc-500">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">

                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-600"
                    >
                      {technology}
                    </span>
                  ))}

                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">

                  <span className="text-xs uppercase tracking-widest text-zinc-700">
                    Concept Project
                  </span>

                  <span className="text-zinc-600 transition group-hover:translate-x-1 group-hover:text-white">
                    ↗
                  </span>

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  )
}

export default MoreProjects