type LogoProps = {
  light?: boolean
}

export function Logo({ light = false }: LogoProps) {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <span className="grid size-8 place-items-center rounded-lg bg-orange text-[15px] font-bold text-white">
        S
      </span>
      <span className="leading-tight">
        <span
          className={`block text-[15px] font-bold tracking-[-0.02em] ${light ? 'text-white' : 'text-ink'}`}
        >
          Sanad
        </span>
        <span
          className={`block text-[11px] font-medium ${light ? 'text-white/55' : 'text-muted'}`}
        >
          Education Cloud
        </span>
      </span>
    </a>
  )
}
