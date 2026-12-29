import { Typography } from "@/components/ui/Typography";
import { Boldtext } from "./Boldtext";

export interface ComparisonContent {
  label: string;
  heading: string;
  intro: string[];
  columns: { key: string; label: string; highlight?: boolean }[];
  rows: Record<string, string>[];
  bottom?: string[];
}

export default function ComparisonTable({ content }: Readonly<{ content: ComparisonContent }>) {
  const { label, heading, intro, columns, rows, bottom } = content;

  return (
    <section className="bg-black py-8 lg:py-10">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#69AE44]/30 px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#69AE44]" />
            <Typography variant="overline" className="text-white/80 text-nowrap">{label}</Typography>
          </div>
          <Typography variant="display-2xl" as="h2" className="mx-auto max-w-5xl text-white leading-tight">
            {heading}
          </Typography>
          {intro.map((paragraph, i) => (
            <Typography key={i} variant="body-xl" className="mx-auto max-w-3xl mt-5 leading-relaxed text-white/90">
              {Boldtext(paragraph)}
            </Typography>
          ))}
        </div>

        <div className="mt-12 overflow-hidden rounded-[1.25rem] border border-white/30">
          <div className="overflow-x-auto">
            <table className="w-full min-w-250 border-collapse">
              <thead>
                <tr className="bg-[#69AE44]/30">
                  {columns.map(({ key, label: columnLabel }) => (
                    <th key={key} scope="col" className="px-6 py-5 text-left">
                      <Typography variant="body-xl" className="font-bold text-white">{columnLabel}</Typography>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className={`border-t border-white/30 ${i % 2 === 1 ? "bg-white/[0.03]" : "bg-transparent"}`}>
                    {columns.map(({ key, highlight }) => (
                      <td key={key} className="px-6 py-4">
                        <Typography variant="body-lg" className={highlight ? "font-semibold text-[#69AE44]" : "text-white"}>
                          {row[key]}
                        </Typography>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {bottom?.map((paragraph, i) => (
          <Typography key={i} variant="body-xl" className="mt-7 leading-relaxed text-white/90">
            {Boldtext(paragraph)}
          </Typography>
        ))}
      </div>
    </section>
  );
}
