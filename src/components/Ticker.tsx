const items = [
  'Admissions, fees, exams, payroll',
  'Multi-institution billing',
  'Roles, audit logs, and exports',
  'Works offline. Syncs when online.',
]

export function Ticker() {
  return (
    <div className="bg-orange text-white">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-3 text-[13px] font-medium sm:px-8">
        {items.map((item) => (
          <span key={item} className="inline-flex items-center gap-2">
            <span className="size-1 rounded-full bg-white/80" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
