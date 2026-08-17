const services = [
  {
    number: '01',
    title: 'Business Websites',
    description:
      'Professional websites for local businesses, startups and service providers that build trust and generate enquiries.',
    tags: ['Responsive', 'Modern UI', 'Contact Forms'],
  },
  {
    number: '02',
    title: 'Landing Pages',
    description:
      'Focused landing pages for products, services, campaigns and personal brands designed around a clear call-to-action.',
    tags: ['Fast', 'Conversion Focused', 'SEO Ready'],
  },
  {
    number: '03',
    title: 'Website Redesign',
    description:
      'Transform an outdated website into a modern, mobile-friendly experience that represents your business better.',
    tags: ['UI Upgrade', 'Mobile First', 'Performance'],
  },
  {
    number: '04',
    title: 'Website Maintenance',
    description:
      'Keep your website updated with content changes, small fixes, deployment support and ongoing improvements.',
    tags: ['Updates', 'Bug Fixes', 'Support'],
  },
]

const Services = () => {
  return (
    <section
      id="services"
      className="bg-zinc-950 py-20 sm:py-24 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

          {/* Heading */}
          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-600">
              Services
            </p>

            <h2
              className="mt-5 max-w-2xl text-4xl font-bold 
              leading-tight tracking-tight sm:text-5xl md:text-6xl"
            >
              What I can build

              <span className="block text-zinc-500">
                for your business.
              </span>
            </h2>

          </div>

          {/* Description */}
          <p
            className="max-w-md text-sm leading-7 text-zinc-500 
            sm:text-base"
          >
            From a simple business website to a complete online
            presence, I focus on building practical solutions
            that look professional and work smoothly.
          </p>

        </div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2">

          {services.map((service) => (
            <article
              key={service.number}
              className="group rounded-3xl border border-white/10 
              bg-zinc-900 p-6 transition duration-300 
              hover:-translate-y-1 hover:border-white/20 
              hover:bg-zinc-800 hover:shadow-2xl 
              sm:p-8 md:p-10"
            >

              {/* Number + Arrow */}
              <div className="flex items-start justify-between">

                <span className="text-sm text-zinc-600">
                  {service.number}
                </span>

                <span
                  className="text-xl text-zinc-600 transition 
                  duration-300 group-hover:-translate-y-1 
                  group-hover:translate-x-1 group-hover:text-white"
                >
                  ↗
                </span>

              </div>

              {/* Title */}
              <h3
                className="mt-10 text-2xl font-semibold 
                sm:mt-14 sm:text-3xl"
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                className="mt-4 max-w-lg text-sm leading-7 
                text-zinc-500 sm:mt-5 sm:text-base"
              >
                {service.description}
              </p>

              {/* Tags */}
              <div className="mt-7 flex flex-wrap gap-2 sm:mt-8">

                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 
                    px-3 py-1.5 text-[11px] text-zinc-500 
                    transition duration-300 
                    group-hover:border-white/15 
                    group-hover:text-zinc-400 sm:text-xs"
                  >
                    {tag}
                  </span>
                ))}

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Services