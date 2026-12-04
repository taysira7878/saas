import {
  Check,
  ChevronRight,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Logo } from './Logo.tsx'

const links = [
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
]

const campuses = [
  { name: 'Al Noor Primary', note: 'On track' },
  { name: 'Green College', note: 'Fees posted' },
  { name: 'West Campus', note: 'Exams open' },
  { name: 'Central Madrasah', note: 'Hifz records' },
]

export function Hero() {
  const [open, setOpen] = useState(false)

  return (
    <header id="top" className="bg-ink text-white">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <nav className="flex h-[72px] items-center justify-between">
          <Logo light />

          <div className="hidden items-center gap-8 text-[14px] font-medium text-white/75 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#cta"
              className="px-3 text-[14px] font-semibold text-white/90 transition hover:text-white"
            >
              Log in
            </a>
            <a
              href="#pricing"
              className="rounded-full bg-orange px-4 py-2 text-[14px] font-semibold text-white transition hover:bg-orange-deep"
            >
              Get started
            </a>
          </div>

          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/15 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {open && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mb-6 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 md:hidden"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-white/85"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-orange px-4 py-2.5 text-center text-[14px] font-semibold"
            >
              Get started
            </a>
          </nav>
        )}

        <div className="grid items-center gap-12 pb-16 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[12.5px] font-medium text-white/80">
              <span className="size-1.5 rounded-full bg-orange" />
              Built for schools, colleges and madrasahs
            </div>

            <h1 className="mt-6 max-w-[560px] text-[42px] font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-[54px]">
              One dashboard for every school, college and madrasah.
            </h1>

            <p className="mt-5 max-w-[480px] text-[16px] leading-7 text-white/65">
              Run admissions, attendance, exams, fees and HR together for all
              your institutions. Each site gets its own data, while owners see
              every campus in a single dashboard.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pricing"
                className="rounded-full bg-orange px-5 py-3 text-[14.5px] font-semibold text-white transition hover:bg-orange-deep"
              >
                Get started
              </a>
              <a
                href="#cta"
                className="rounded-full border border-white/20 px-5 py-3 text-[14.5px] font-semibold text-white transition hover:bg-white/5"
              >
                Book a demo
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/55">
              <span className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-orange" />
                Group-ready institutions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-orange" />
                Private data stays local
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-orange" />
                Free trial · 14 days
              </span>
            </div>
          </div>

          <DashboardCard />
        </div>
      </div>
    </header>
  )
}

function DashboardCard() {
  return (
    <div className="rounded-[22px] border border-white/10 bg-white p-4 text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[13px] font-semibold">Group overview</p>
          <p className="text-[12px] text-muted">This month</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-0.5 text-[12.5px] font-semibold text-orange"
        >
          Manage
          <ChevronRight size={14} />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat value="4,820" label="Active students" />
        <Stat value="$186k" label="Fees collected" />
        <Stat value="93.8%" label="Attendance" />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1.4fr_0.8fr]">
        <ul className="divide-y divide-line rounded-2xl border border-line">
          {campuses.map((campus) => (
            <li
              key={campus.name}
              className="flex items-center justify-between gap-3 px-3 py-2.5"
            >
              <span className="flex items-center gap-2 text-[13px] font-medium">
                <span className="grid size-5 place-items-center rounded-full bg-orange/10 text-orange">
                  <Check size={12} strokeWidth={2.5} />
                </span>
                {campus.name}
              </span>
              <span className="text-[12px] text-muted">{campus.note}</span>
            </li>
          ))}
        </ul>

        <div className="grid content-start gap-2">
          <MiniStat value="3" label="roles & campuses" />
          <MiniStat value="12" label="open tasks" />
          <MiniStat value="148" label="staff" />
        </div>
      </div>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl bg-cream px-3 py-3">
      <p className="text-[20px] font-bold tracking-[-0.03em]">{value}</p>
      <p className="mt-0.5 text-[11.5px] text-muted">{label}</p>
    </div>
  )
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-line px-3 py-2.5">
      <p className="text-[16px] font-bold tracking-[-0.03em]">{value}</p>
      <p className="text-[11.5px] text-muted">{label}</p>
    </div>
  )
}
