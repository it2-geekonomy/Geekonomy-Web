import { Typography } from "@/components/ui/Typography";
import { Boldtext } from "./Boldtext";
import { OurProcessProps } from "@/lib/constants/Landingpagetypes";

export default function StepSection({ content }: Readonly<OurProcessProps>) {
  const { label, heading, intro, bottom, steps, flow, flowHeading, flowIntro } = content;

  return (
    <section id="process" className="flex w-full flex-col items-center bg-black py-6 lg:py-10">
      <div className="flex w-full max-w-7xl flex-col gap-10 px-6 lg:gap-10 lg:px-8">
        <div className="flex w-full lg:px-30 flex-col items-center gap-5  text-center">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#69AE44]/30 px-4 py-2">
            <span className="size-1.5 rounded-full bg-[#69AE44]" />
            <Typography variant="overline" className="text-white/80">
              {label}
            </Typography>
          </div>

          <Typography variant="display-2xl" as="h2" className="text-white leading-tight">
            {heading}
          </Typography>

          <div className="flex w-full flex-col gap-4">
            {intro.map((paragraph, i) => (
              <Typography key={i} variant="body-xl" className="leading-relaxed text-white/90">
                {Boldtext(paragraph)}
              </Typography>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col gap-7">
          <div className="flex flex-col gap-4">
            {steps.map((s) => (
              <div
                key={s.n}
                className="step-glow-card relative grid grid-cols-[auto_1fr] items-start gap-4 rounded-2xl border border-white/10 bg-[#111111] p-5 transition-transform hover:translate-x-1.5 sm:gap-6 sm:p-8"
              >
                <span className="flex size-14 flex-none items-center justify-center rounded-xl bg-[#69AE44] text-2xl font-extrabold text-black">
                  {s.n}
                </span>

                <div className="flex flex-col gap-2">
                  <Typography variant="h3" as="h3" className="mb-2 text-white font-semibold">
                    {s.title}
                  </Typography>

                  {s.desc.map((sentence, i) => (
                    <Typography
                      key={i}
                      variant="body-lg"
                      className="leading-relaxed text-white/90"
                    >
                      {sentence}
                    </Typography>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {(flowHeading || flowIntro) && (
            <div className="flex flex-col gap-2">
              {flowHeading && (
                <Typography variant="h3" as="h3" className="text-white font-semibold">
                  {flowHeading}
                </Typography>
              )}
              {flowIntro && (
                <Typography variant="body-xl" className="leading-relaxed text-white/90">
                  {flowIntro}
                </Typography>
              )}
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

          {!!bottom?.length && (
            <div className="flex w-full flex-col gap-4">
              {bottom.map((paragraph, i) => (
                <Typography key={i} variant="body-xl" className="leading-relaxed text-white/90">
                  {Boldtext(paragraph)}
                </Typography>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
