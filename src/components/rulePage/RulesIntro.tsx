import { Icon } from "../common/Icons";

export function RulesIntro() {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
        <Icon name="spark" size={15} />
        <span>Understand the fundamentals</span>
      </div>

      <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#102e50] sm:text-4xl">
            How to identify significant digits
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            Significant figures help us express how precise a measurement
            is. Use these six rules to determine which digits matter, which
            zeros count, and how measurements should be written.
          </p>
        </div>

        <div className="shrink-0 rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4">
          <p className="text-xs font-medium uppercase tracking-wider text-blue-600">
            Fundamental rules
          </p>

          <p className="mt-1 text-2xl font-semibold text-[#102e50]">
            06{" "}
            <span className="text-sm font-normal text-slate-500">
              rules
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}