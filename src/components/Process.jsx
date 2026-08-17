const steps = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We discuss your business, goals, target customers, required pages and features.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'I organize the content, structure and user experience before development begins.',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'I build the website, make it responsive and test it across different screen sizes.',
  },
  {
    number: '04',
    title: 'Launch',
    description:
      'Once everything is approved, I deploy the website and help you get it online.',
  },
]

const Process = () => {
  return (
    <section className="bg-zinc-950 py-28">

      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="max-w-3xl">

          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-600">
            How I Work
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
            A simple process
            <span className="block text-zinc-500">
              from idea to launch.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl leading-7 text-zinc-500">
            No complicated process. We define what you need,
            build it, review it and launch it.
          </p>

        </div>

        {/* Steps */}
        <div className="mt-16 border-t border-white/10">

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="group grid gap-6 border-b border-white/10 py-10 md:grid-cols-[100px_220px_1fr] md:items-center"
            >

              {/* Number */}
              <span className="text-sm text-zinc-700">
                {step.number}
              </span>

              {/* Title */}
              <h3 className="text-3xl font-semibold transition group-hover:text-zinc-400">
                {step.title}
              </h3>

              {/* Description */}
              <div className="flex items-center justify-between gap-8">

                <p className="max-w-xl leading-7 text-zinc-500">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <span className="hidden text-xl text-zinc-700 md:block">
                    ↓
                  </span>
                )}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Process