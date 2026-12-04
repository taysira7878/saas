import { Logo } from './Logo.tsx'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Modules', href: '#features' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#top' },
      { label: 'Contact', href: 'mailto:hello@sanad.cloud' },
      { label: 'Careers', href: 'mailto:hello@sanad.cloud' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help center', href: '#faq' },
      { label: 'Docs', href: '#how' },
      { label: 'Status', href: '#top' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-[260px] text-[14px] leading-6 text-white/55">
              School, college and madrasah management for education groups.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="text-[13px] font-semibold text-white/90">
                {column.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[14px] text-white/55 transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-[13px] text-white/40">
          © 2026 Sanad Education Cloud. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
