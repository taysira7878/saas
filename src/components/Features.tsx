import {
  Building2,
  GraduationCap,
  LayoutDashboard,
  ScrollText,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

const features: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: 'Share data per institution',
    body: 'Keep students, staff, fees and records inside each campus. Owners still see the whole group.',
    icon: Building2,
  },
  {
    title: 'Owner dashboard',
    body: 'One view of attendance, fees, exams and open work across every institution you run.',
    icon: LayoutDashboard,
  },
  {
    title: 'Students and admissions',
    body: 'Applications, enrollment, class lists and student records in a single admissions flow.',
    icon: Users,
  },
  {
    title: 'Attendance and exams',
    body: 'Daily registers, report cards and exam sessions without standing up a second system.',
    icon: GraduationCap,
  },
  {
    title: 'Fees and payments',
    body: 'Invoices, receipts and balances for every campus, with group-level totals for owners.',
    icon: Wallet,
  },
  {
    title: 'Madrasah tools',
    body: 'Hifz progress, halaqah groups and Islamic studies records sit beside the rest of the school.',
    icon: ScrollText,
  },
]

export function Features() {
  return (
    <section id="features" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="text-[12px] font-semibold tracking-[0.16em] text-orange">
            FOR GROUPS
          </p>
          <h2 className="mt-3 text-[32px] font-extrabold leading-[1.15] tracking-[-0.04em] sm:text-[40px]">
            Everything an education group needs, in one place
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-muted">
            Each institution keeps its own students, staff, fees and records.
            Owners see the whole group.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-line bg-white p-5 shadow-[0_1px_0_rgba(17,17,17,0.02)]"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-orange/10 text-orange">
                <feature.icon size={18} />
              </span>
              <h3 className="mt-4 text-[16px] font-bold tracking-[-0.02em]">
                {feature.title}
              </h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">
                {feature.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
