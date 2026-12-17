import type { TemplateItem } from "@/data/templates";

export function TemplatePreviewArt({
  template,
  large = false,
}: {
  template: TemplateItem;
  large?: boolean;
}) {
  const { bg, accent } = template.previewTheme;

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br ${bg} aspect-[16/9] ${
        large ? "rounded-2xl" : "rounded-xl"
      } border border-white/12 select-none`}
    >
      {/* Real studio-grade generated website showcase artwork */}
      <img
        src={template.image}
        alt={`${template.name} — ${template.category} website preview`}
        loading={large ? "eager" : "lazy"}
        draggable={false}
        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.045]"
      />

      {/* Subtle glass sheen vignette along edges for seamless dark-glass integration */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/12" />

      {/* Minimal bottom-left live speed & architecture micro-pill */}
      <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] text-zinc-100 backdrop-blur-md">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          {template.pagesSummary}
        </span>

        <span className="rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 backdrop-blur-md">
          {template.lighthouseScore} FPS
        </span>
      </div>
    </div>
  );
}
