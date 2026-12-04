const steps = [
  {
    number: '01',
    title: 'Create your group',
    body: 'Name the owner workspace and choose how your education group is organized.',
  },
  {
    number: '02',
    title: 'Add institutions',
    body: 'Give each school, college or madrasah its own data, staff and billing.',
  },
  {
    number: '03',
    title: 'Invite and enroll',
    body: 'Add admins and teachers, then bring students in and start the term.',
  },
]

export function Steps() {
  return (
    <section id="how" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="mx-auto max-w-[560px] text-center">
          <p className="text-[12px] font-semibold tracking-[0.16em] text-orange">
            HOW IT WORKS
          </p>
          <h2 className="mt-3 text-[32px] font-extrabold tracking-[-0.04em] sm:text-[40px]">
            Up and running in three steps
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-muted">
            No complicated setup. Create your group, add institutions and invite
            your team.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-line bg-cream/60 p-6"
            >
              <p className="text-[28px] font-extrabold tracking-[-0.04em] text-orange">
                {step.number}
              </p>
              <h3 className="mt-4 text-[18px] font-bold tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-6 text-muted">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
