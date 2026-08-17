const technologies = [
  'React.js',
  'JavaScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Java',
  'Spring Boot',
  'SQL',
  'REST APIs',
  'Git & GitHub',
]

const TechStrip = () => {
  return (
    <section className="border-y border-white/10 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-10">

        <div className="flex flex-col gap-6 md:flex-row md:items-center">

          {/* Label */}
          <div className="shrink-0">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-600">
              Building with
            </p>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-x-7 gap-y-3 md:ml-auto md:justify-end">

            {technologies.map((technology) => (
              <span
                key={technology}
                className="text-sm text-zinc-500 transition hover:text-white"
              >
                {technology}
              </span>
            ))}

          </div>

        </div>

      </div>
    </section>
  )
}

export default TechStrip