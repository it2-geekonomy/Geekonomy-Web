import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Typography } from "@/components/ui/Typography";
import { handleScrollToContact } from "@/components/Scrolltosection/Scrolltocontact";
import type { CTACard } from "@/lib/constants/Landingpagetypes";

export default function CardCTA({ cta }: Readonly<{ cta: CTACard }>) {
  return (
    <div className="flex w-full flex-col justify-center gap-2 rounded-2xl bg-gradient-to-br from-[#69AE44] to-[#4d8a2f] p-7">
      <div className="flex flex-col">
        <Typography variant="h3" as="p" className="pb-2 text-black font-bold">
          {cta.title}
        </Typography>
        {Array.isArray(cta.description) ? (
          <div className="flex flex-col gap-2 pb-5">
            {cta.description.map((paragraph, i) => (
              <Typography key={i} variant="body-lg" className="text-black/70">
                {paragraph}
              </Typography>
            ))}
          </div>
        ) : (
          <Typography variant="body-lg" className="pb-5 text-black/70">
            {cta.description}
          </Typography>
        )}
      </div>

      <Link
        href="#contact"
        onClick={handleScrollToContact}
        className="group inline-flex w-fit self-center items-center justify-center gap-2 bg-black text-white border-2 border-transparent px-5 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
      >
        <Typography as="span" variant="body-lg" className="text-white transition-colors duration-200">
          {cta.buttonText}
        </Typography>
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
