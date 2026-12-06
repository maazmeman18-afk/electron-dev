import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceGuide as Guide } from "@/lib/content/service-guides";

/**
 * Answer-first guide for a service page: a "how to choose" comparison, then
 * what affects the cost and what to prepare. Server-rendered, no JavaScript.
 */
export function ServiceGuide({ guide, id }: { guide: Guide; id: string }) {
  const { compare, costFactors, prepare } = guide;

  return (
    <>
      <section aria-labelledby={`${id}-compare`} className="mt-20 sm:mt-28">
        <SectionHeading eyebrow="How to choose" size="md">
          <span id={`${id}-compare`}>{compare.heading}</span>
        </SectionHeading>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{compare.intro}</p>

        {/* Desktop and tablet: a real table. */}
        <div className="card-outline mt-10 hidden overflow-hidden rounded-3xl bg-paper md:block">
          <table className="w-full border-collapse text-left">
            <thead className="bg-ink text-paper">
              <tr>
                <th scope="col" className="w-48 px-6 py-4 text-xs font-bold uppercase tracking-[0.15em]">
                  <span className="sr-only">Topic</span>
                </th>
                {compare.columns.map((col) => (
                  <th key={col} scope="col" className="px-6 py-4 font-display text-base font-extrabold uppercase tracking-tight">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compare.rows.map((row) => (
                <tr key={row.label} className="border-t-2 border-line align-top">
                  <th scope="row" className="px-6 py-4 font-display text-sm font-extrabold uppercase tracking-tight text-primary">
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={i} className="px-6 py-4 leading-relaxed">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Phones: one card per row, both options stacked. */}
        <ul className="mt-8 grid gap-4 md:hidden">
          {compare.rows.map((row) => (
            <li key={row.label} className="card-outline rounded-2xl bg-paper p-5">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-tight text-primary">{row.label}</h3>
              <dl className="mt-3 space-y-3">
                {row.values.map((value, i) => (
                  <div key={i}>
                    <dt className="text-xs font-bold uppercase tracking-wide text-muted">{compare.columns[i]}</dt>
                    <dd className="mt-0.5 leading-relaxed">{value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>

        <p className="mt-6 rounded-2xl border-l-4 border-accent bg-sand px-5 py-4 font-semibold leading-relaxed">
          {compare.rule}
        </p>
      </section>

      <div className="mt-20 grid gap-6 sm:mt-28 lg:grid-cols-2">
        <section aria-labelledby={`${id}-cost`} className="card-outline rounded-3xl bg-paper p-6 sm:p-8">
          <h2 id={`${id}-cost`} className="font-display text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">
            {costFactors.heading}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">{costFactors.intro}</p>
          <ul className="mt-5 space-y-3">
            {costFactors.items.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-muted">{costFactors.outro}</p>
        </section>

        <section aria-labelledby={`${id}-prepare`} className="card-outline rounded-3xl bg-sand p-6 sm:p-8">
          <h2 id={`${id}-prepare`} className="font-display text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">
            What to prepare before you start
          </h2>
          <ol className="mt-5 space-y-3">
            {prepare.map((item, i) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <span
                  aria-hidden="true"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper text-xs font-bold"
                >
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Don&rsquo;t have everything yet? That&rsquo;s fine: we&rsquo;ll work it out together on the first call.
          </p>
        </section>
      </div>
    </>
  );
}
