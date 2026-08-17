const benefits = [
  {
    number: '01',
    title: 'Modern Design',
    description:
      'Clean, professional interfaces that make your business look credible and memorable.',
  },
  {
    number: '02',
    title: 'Responsive',
    description:
      'Websites designed to work smoothly across phones, tablets and desktops.',
  },
  {
    number: '03',
    title: 'Business Focused',
    description:
      'Clear calls-to-action and useful features that help visitors become customers.',
  },
]

const About = () => {
  return (
    <section id="about" className="bg-zinc-900 py-28">

      <div className="mx-auto max-w-7xl px-6">

        {/* Section Header */}
        <div className="grid gap-12 md:grid-cols-2 md:items-start">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              About Me
            </p>

            <h2 className="mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              I don't just build websites.
              <span className="block text-zinc-500">
                I build digital experiences.
              </span>
            </h2>
          </div>

          <div className="max-w-xl">

            <p className="text-lg leading-8 text-zinc-300">
              I'm Sagar Motekar, a Computer Science graduate and
              web developer based in Maharashtra. I build modern,
              responsive websites for businesses, startups and
              professionals.
            </p>

            <p className="mt-6 leading-8 text-zinc-500">
              My development background includes React.js,
              JavaScript, Node.js, Express.js, MongoDB, SQL,
              Java and Spring Boot. I combine those technical
              skills with a focus on clean design and practical
              business requirements.
            </p>

          </div>

        </div>

        {/* Benefits */}
        <div className="mt-20 grid border-y border-white/10 md:grid-cols-3">

          {benefits.map((benefit, index) => (
            <div
              key={benefit.number}
              className={`py-10 md:px-8 ${
                index !== 0 ? 'border-t border-white/10 md:border-l md:border-t-0' : ''
              }`}
            >

              <span className="text-sm text-zinc-600">
                {benefit.number}
              </span>

              <h3 className="mt-6 text-2xl font-semibold">
                {benefit.title}
              </h3>

              <p className="mt-4 leading-7 text-zinc-500">
                {benefit.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default About