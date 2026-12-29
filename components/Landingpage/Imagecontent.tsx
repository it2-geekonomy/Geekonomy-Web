import Image from "next/image";
import { Typography } from "@/components/ui/Typography";
import { Boldtext } from "./Boldtext";
import type { ImageContentProps } from "@/lib/constants/Landingpagetypes";

export default function ImageContent({ content }: Readonly<ImageContentProps>) {
  const { label, heading, intro, subheading, subintro, bulletIntro, bullets, cards, flow, flowLabel, bottom, image, imageAlt } = content;
  const cardColumns =
    cards?.length === 2
      ? "md:grid-cols-2"
      : cards && cards.length >= 3
        ? "md:grid-cols-2 lg:grid-cols-3"
        : "md:grid-cols-1";

  return (
    <section id="strategy" className="flex w-full flex-col items-center bg-black py-6 lg:py-10">
      <div className="flex w-full max-w-7xl flex-col px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-1 flex w-full flex-col items-center gap-5 text-center lg:items-start lg:text-left">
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

            {subheading && (
              <Typography variant="h3" as="h3" className="w-full text-white font-semibold">
                {subheading}
              </Typography>
            )}

            {!!subintro?.length && (
              <div className="flex w-full flex-col gap-4">
                {subintro.map((paragraph, i) => (
                  <Typography key={i} variant="body-xl" className="leading-relaxed text-white/90">
                    {Boldtext(paragraph)}
                  </Typography>
                ))}
              </div>
            )}

            {!!bullets?.length && (
              <div className="flex w-full flex-col gap-4">
                {bulletIntro && (
                  <Typography variant="body-xl" className="leading-relaxed text-white/90">
                    {Boldtext(bulletIntro)}
                  </Typography>
                )}
                <ul className="flex w-full flex-col gap-4 pl-5 text-left">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-4">
                      <span className="mt-2.5 inline-block size-2.5 shrink-0 rounded-full bg-[#69AE44]" />
                      <Typography variant="body-xl" className="leading-relaxed text-white/90">
                        {Boldtext(bullet)}
                      </Typography>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="order-2 flex w-full justify-center">
            <div className="relative aspect-4/5 w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#111111] lg:max-w-none">
              <Image
                src={image}
                alt={imageAlt}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {!!cards?.length && (
          <div className={`mt-11 grid grid-cols-1 gap-5 ${cardColumns}`}>
            {cards.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex w-full flex-col gap-4 rounded-2xl border border-white/10 bg-[#111111] p-7 transition-all hover:-translate-y-1 hover:border-[#69AE44]/40"
              >
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#69AE44]/10 text-[#69AE44] sm:size-12">
                  <Icon className="size-4.5 sm:size-6" strokeWidth={1.8} />
                </div>

                <div className="flex flex-col">
                  <Typography variant="h3" as="h3" className="mb-2 text-white font-semibold">
                    {title}
                  </Typography>

                  {Array.isArray(desc) ? (
                    <div className="flex flex-col gap-2">
                      {desc.map((line, i) => (
                        <Typography key={i} variant="body-lg" className="leading-relaxed text-white/90">
                          {line}
                        </Typography>
                      ))}
                    </div>
                  ) : (
                    <Typography variant="body-lg" className="leading-relaxed text-white/90">
                      {desc}
                    </Typography>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {flowLabel && (
          <Typography variant="body-xl" className="mt-7 leading-relaxed text-white/90">
            {Boldtext(flowLabel)}
          </Typography>
        )}

        {!!flow?.length && (
          <div className="mt-11 overflow-x-auto rounded-2xl border border-[#69AE44] bg-[#69AE44]/10 p-7 lg:overflow-visible">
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
                  {i < flow.length - 1 && <span className="text-[#69AE44]">→</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {!!bottom?.length && (
          <div className="mt-7 flex w-full flex-col gap-4">
            {bottom.map((paragraph, i) => (
              <Typography key={i} variant="body-xl" className="leading-relaxed text-white/90">
                {Boldtext(paragraph)}
              </Typography>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
