import { Typography } from "@/components/ui/Typography";
import { Boldtext } from "./Boldtext";
import { TextSectionProps } from "@/lib/constants/Landingpagetypes";

export default function TextSection({ content }: Readonly<TextSectionProps>) {
  const { label, heading, paragraphs, subheading, groups, bottom, flow } = content;

  return (
    <section id="service" className="flex w-full flex-col items-center bg-black py-6 lg:py-10">
      <div className="flex w-full max-w-7xl flex-col gap-10 px-6 lg:px-8">
        <div className="flex w-full lg:px-30 flex-col items-center gap-5  text-center">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#69AE44]/30 px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#69AE44]" />
            <Typography variant="overline" className="text-white/80">
              {label}
            </Typography>
          </div>

          <Typography variant="display-2xl" as="h2" className="text-white leading-tight">
            {heading}
          </Typography>

          <div className="flex w-full flex-col gap-4">
            {paragraphs.map((paragraph, i) => (
              <Typography
                key={i}
                variant="body-xl"
                className="leading-relaxed text-white/90"
              >
                {Boldtext(paragraph)}
              </Typography>
            ))}
          </div>

          {subheading && (
            <Typography
              variant="display-xl"
              as="h3"
              className="font-semibold text-white leading-tight"
            >
              {subheading}
            </Typography>
          )}
        </div>

        {!!groups?.length && (
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {groups.map(({ heading: groupHeading, items }) => (
              <div key={groupHeading} className="flex justify-center md:justify-start">
                <div className="flex w-full max-w-md flex-col space-y-4 text-white/90">
                  <Typography variant="h3" as="h3" className="font-semibold text-white">
                    {groupHeading}
                  </Typography>
                  <ul className="space-y-4">
                    {items.map((item) => (
                      <li key={item} className="pl-8 flex gap-4">
                        <span className="mt-2.5 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#69AE44]" />
                        <Typography variant="body-xl" className="leading-relaxed">
                          {item}
                        </Typography>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {!!bottom?.length && (
          <div className="flex w-full flex-col gap-4">
            {bottom.map((paragraph, i) => (
              <Typography key={i} variant="body-xl" className="leading-relaxed text-white/90">
                {Boldtext(paragraph)}
              </Typography>
            ))}
          </div>
        )}

        {!!flow?.length && (
          <div className="overflow-x-auto rounded-2xl border border-[#69AE44] bg-[#69AE44]/10 p-7 lg:overflow-visible">
            <div className="flex w-max items-center gap-3 lg:w-full lg:flex-wrap lg:justify-center">
              {flow.map((step, i) => (
                <div key={step} className="flex items-center gap-3">
                  <span
                    className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold ${
                      i === flow.length - 1
                        ? "bg-[#69AE44] text-black"
                        : "border border-white/10 bg-white/10 text-white/80"
                    }`}
                  >
                    {step}
                  </span>
                  {i < flow.length - 1 && (
                    <span className="text-[#69AE44]">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}