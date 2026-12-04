import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    audience: 'For a single campus or madrasah',
    features: [
      '1 institution',
      'Up to 500 students',
      'Attendance and exams',
      'Fees and billing',
      'Email support',
    ],
    cta: 'Choose Starter',
    featured: false,
  },
  {
    name: 'Growth',
    price: '$79',
    period: '/month',
    audience: 'For groups with several institutions',
    features: [
      '5 institutions',
      'Up to 2,500 students',
      'Roles and audit logging',
      'Multi-site billing',
      'Priority support',
    ],
    cta: 'Start with Growth',
    featured: true,
  },
  {
    name: 'Custom',
    price: 'Custom',
    period: '',
    audience: 'For larger education operators',
    features: [
      'Unlimited institutions',
      'Custom student limits',
      'Dedicated onboarding',
      'Priority support',
      'Success team',
    ],
    cta: 'Contact sales',
    featured: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="text-[12px] font-semibold tracking-[0.16em] text-orange">
            SIMPLE PRICING
          </p>
          <h2 className="mt-3 text-[32px] font-extrabold leading-[1.15] tracking-[-0.04em] sm:text-[40px]">
            Start with one institution. Add sites when you are ready.
          </h2>
        </div>

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-[22px] border p-6 sm:p-7 ${
                plan.featured
                  ? 'border-ink bg-ink text-white shadow-[0_24px_50px_-28px_rgba(17,17,17,0.7)]'
                  : 'border-line bg-white text-ink'
              }`}
            >
              {plan.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-orange px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                  Popular
                </span>
              )}
              <p className="text-[14px] font-semibold">{plan.name}</p>
              <p className="mt-4 flex items-end gap-1">
                <span className="text-[44px] font-extrabold leading-none tracking-[-0.045em]">
                  {plan.price}
                </span>
                {plan.period && (
                  <span
                    className={`mb-1 text-[14px] ${plan.featured ? 'text-white/55' : 'text-muted'}`}
                  >
                    {plan.period}
                  </span>
                )}
              </p>
              <p
                className={`mt-3 text-[14px] ${plan.featured ? 'text-white/65' : 'text-muted'}`}
              >
                {plan.audience}
              </p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[14px]"
                  >
                    <Check size={16} className="mt-0.5 shrink-0 text-orange" />
                    <span className={plan.featured ? 'text-white/85' : ''}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-8 block rounded-full px-4 py-3 text-center text-[14px] font-semibold transition ${
                  plan.featured
                    ? 'bg-orange text-white hover:bg-orange-deep'
                    : 'border border-line bg-white text-ink hover:bg-cream'
                }`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
