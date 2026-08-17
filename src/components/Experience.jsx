const experience = [
  {
    period: '2026',
    role: 'Software Developer Intern',
    company: 'Mavenark Technologies',
    description:
      'Worked on software development tasks while gaining practical experience with application development and modern development workflows.',
  },

  {
    period: '2026',
    role: 'Java Full Stack Training',
    company: 'QSpiders, Pune',
    description:
      'Completed hands-on training covering Core Java, OOP, SQL, web technologies and full-stack development concepts.',
  },
]

const Experience = () => {
  return (
    <section className="bg-zinc-900 py-28">

      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="grid gap-10 md:grid-cols-2">

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Background
            </p>

            <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
              Building my
              <span className="block text-zinc-500">
                foundation.
              </span>
            </h2>

          </div>

          <p className="max-w-xl leading-8 text-zinc-500">
            My background combines software development training,
            internship experience and hands-on project building.
            I'm continuously improving my skills by building and
            shipping real applications.
          </p>

        </div>

        {/* Experience List */}
        <div className="mt-16 border-t border-white/10">

          {experience.map((item) => (
            <article
              key={`${item.role}-${item.company}`}
              className="grid gap-6 border-b border-white/10 py-10 md:grid-cols-[120px_1fr_1.2fr] md:items-start"
            >

              <span className="text-sm text-zinc-600">
                {item.period}
              </span>

              <div>

                <h3 className="text-xl font-semibold">
                  {item.role}
                </h3>

                <p className="mt-2 text-sm text-zinc-600">
                  {item.company}
                </p>

              </div>

              <p className="max-w-xl leading-7 text-zinc-500">
                {item.description}
              </p>

            </article>
          ))}

        </div>

        {/* Education */}
        <div className="mt-20 grid gap-8 rounded-3xl border border-white/10 bg-zinc-950 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-10">

          <div>

            <p className="text-xs uppercase tracking-[0.2em] text-zinc-600">
              Education
            </p>

            <h3 className="mt-4 text-2xl font-semibold">
              B.Tech — Computer Science & Engineering
            </h3>

            <p className="mt-2 text-zinc-500">
              G H Raisoni College of Engineering and Management
            </p>

          </div>

          <div className="md:text-right">

            <p className="text-3xl font-bold">
              8.46
            </p>

            <p className="mt-1 text-sm text-zinc-600">
              CGPA / 10
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Experience