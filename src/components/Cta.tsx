export function Cta() {
  return (
    <section id="cta" className="bg-white pb-20 sm:pb-24">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-orange px-6 py-8 text-ink sm:px-10 sm:py-10 lg:flex-row lg:items-center">
          <div className="max-w-[640px]">
            <h2 className="text-[30px] font-extrabold leading-[1.12] tracking-[-0.04em] sm:text-[38px]">
              Ready to run every institution from one place?
            </h2>
            <p className="mt-3 text-[15.5px] font-medium text-ink/75">
              Start your free trial and add your first institution in minutes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#pricing"
              className="rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-black"
            >
              Start free trial
            </a>
            <a
              href="mailto:hello@sanad.cloud"
              className="rounded-full border border-ink/25 bg-transparent px-5 py-3 text-[14px] font-semibold text-ink transition hover:bg-white/20"
            >
              Book a demo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
