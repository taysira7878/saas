import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const items = [
  {
    q: 'Can each institution keep its own data?',
    a: 'Yes. Students, staff, fees and records stay with the campus. Owners get a group view without mixing site data together.',
  },
  {
    q: 'Does Sanad work for madrasahs as well as schools?',
    a: 'It does. You can run hifz progress, halaqah groups and Islamic studies next to admissions, attendance, exams and fees.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Every new group gets 14 days. Add your first institution, invite staff, and enroll students before you choose a plan.',
  },
  {
    q: 'Can we add campuses later?',
    a: 'Start on Starter with one site, then move to Growth or Custom as you open colleges, branches or sister madrasahs.',
  },
]

export function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        <div className="text-center">
          <p className="text-[12px] font-semibold tracking-[0.16em] text-orange">
            FAQ
          </p>
          <h2 className="mt-3 text-[32px] font-extrabold tracking-[-0.04em] sm:text-[40px]">
            Questions groups ask first
          </h2>
        </div>

        <div className="mt-10 divide-y divide-line rounded-2xl border border-line">
          {items.map((item, index) => {
            const expanded = open === index
            return (
              <div key={item.q}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={expanded}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpen(expanded ? -1 : index)}
                >
                  <span className="text-[15.5px] font-semibold">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-muted transition ${expanded ? 'rotate-180' : ''}`}
                  />
                </button>
                <div id={`faq-answer-${index}`} hidden={!expanded}>
                  <p className="px-5 pb-5 text-[14.5px] leading-6 text-muted">
                    {item.a}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
