export default function Header() {
  return (
    <section className="rounded-[24px] border border-sky-200/70 bg-[linear-gradient(135deg,#FFFFFF_0%,#EFF6FF_55%,#DBEAFE_100%)] p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.7fr)] lg:items-end">
        <div>
          <p className="mb-3 inline-flex rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#18181B]">How it works</p>
          <h2 className="max-w-[16ch] text-[clamp(2rem,2.3vw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#18181B]">
            Upload once, read the pipeline, understand the threat.
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600 md:text-base md:leading-7">
            IntrusionIQ keeps the flow simple: the CSV goes in, the model processes it, and the threat summary comes back in a layout that explains itself.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[18px] border border-white bg-white/90 p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
            <span className="block text-[0.68rem] uppercase tracking-[0.18em] text-slate-500">Input</span>
            <strong className="mt-2 block text-[0.98rem] text-[#18181B]">CSV upload</strong>
          </div>
          <div className="rounded-[18px] border border-white bg-white/90 p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
            <span className="block text-[0.68rem] uppercase tracking-[0.18em] text-slate-500">Process</span>
            <strong className="mt-2 block text-[0.98rem] text-[#18181B]">Two-stage ML</strong>
          </div>
          <div className="rounded-[18px] border border-white bg-white/90 p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
            <span className="block text-[0.68rem] uppercase tracking-[0.18em] text-slate-500">Output</span>
            <strong className="mt-2 block text-[0.98rem] text-[#18181B]">Threat summary</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
