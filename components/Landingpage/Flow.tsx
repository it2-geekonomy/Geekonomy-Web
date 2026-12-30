export default function Flow({ steps: flow }: Readonly<{ steps: string[] }>) {
  return (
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
  );
}
