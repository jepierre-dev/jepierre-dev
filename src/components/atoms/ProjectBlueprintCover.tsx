interface ProjectBlueprintCoverProps {
  variant: "mcp" | "coins";
  compact?: boolean;
}

export function ProjectBlueprintCover({
  variant,
  compact = false,
}: ProjectBlueprintCoverProps) {
  if (variant === "mcp") {
    return (
      <div className="bg-blueprint-grid relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B1120] p-5 text-white sm:p-6">
        {/* Top MCP header */}
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-wider sm:text-xs">
          <span className="inline-flex items-center gap-1.5 border border-[#FF6224]/60 bg-[#FF6224]/15 px-2.5 py-1 text-[#FF8A5B]">
            <span className="h-1.5 w-1.5 bg-[#FF6224]" aria-hidden="true" />
            IA · PROTOCOLO MCP
          </span>
          <span className="text-slate-400">TYPESCRIPT · NODE.JS</span>
        </div>

        {/* Architectural MCP flow schematic */}
        <div className={`my-auto grid grid-cols-3 items-center gap-2 sm:gap-3 ${compact ? "py-2" : "py-4"}`}>
          <div className="border border-white/20 bg-white/[0.04] p-2.5 sm:p-3">
            <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">CLIENTE</p>
            <p className="mt-1 font-display text-xs font-extrabold text-white sm:text-sm">
              Agentes IA
            </p>
            <p className="mt-1 font-mono text-[10px] text-[#60A5FA]">IDE / LLMs</p>
          </div>

          <div className="relative border border-[#FF6224] bg-[#FF6224]/10 p-2.5 text-center sm:p-3">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#FF8A5B]">SERVIDOR</p>
            <p className="mt-1 font-display text-xs font-extrabold text-white sm:text-sm">
              Chrono MCP
            </p>
            <p className="mt-1 font-mono text-[10px] text-emerald-400">ESQUEMAS · CONTEXTO</p>
          </div>

          <div className="border border-white/20 bg-white/[0.04] p-2.5 sm:p-3">
            <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">FUENTE</p>
            <p className="mt-1 font-display text-xs font-extrabold text-white sm:text-sm">
              Chrono UI
            </p>
            <p className="mt-1 font-mono text-[10px] text-slate-300">Tokens + Guías</p>
          </div>
        </div>

        {/* Bottom impact bar */}
        <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[10px] sm:text-[11px]">
          <span className="text-slate-300">ChronoSoft Colombia</span>
          <span className="font-bold text-emerald-400">CONTEXTO REAL · 0 IMPROVISACIÓN</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-blueprint-grid relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0F172A] p-5 text-white sm:p-6">
      {/* Top header */}
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-wider sm:text-xs">
        <span className="inline-flex items-center gap-1.5 border border-[#60A5FA]/60 bg-[#60A5FA]/15 px-2.5 py-1 text-[#93C5FD]">
          FINTECH · SISTEMA DE DISEÑO
        </span>
        <span className="text-slate-400">WOMPI · AWS</span>
      </div>

      {/* Checkout + Design System split blueprint */}
      <div className={`my-auto grid grid-cols-12 gap-3 ${compact ? "py-2" : "py-4"}`}>
        <div className="col-span-7 border border-white/20 bg-white/[0.04] p-3">
          <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
            <span>PAGO MÓVIL</span>
            <span className="text-emerald-400">QR → PAGO</span>
          </div>
          <p className="mt-2 font-display text-sm font-extrabold text-white sm:text-base">
            Coins Pay Web
          </p>
          <div className="mt-2.5 flex items-center justify-between border-t border-white/15 pt-2 font-mono text-[10px]">
            <span className="text-slate-300">Pasarela Wompi</span>
            <span className="bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-300">
              100–200 PAGOS/DÍA
            </span>
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between border border-white/20 bg-white/[0.04] p-3">
          <p className="font-mono text-[9px] uppercase text-slate-400">TOKENS UI</p>
          <div className="my-2 grid grid-cols-3 gap-1.5">
            <span className="h-4 border border-white/25 bg-[#FF6224]" />
            <span className="h-4 border border-white/25 bg-[#60A5FA]" />
            <span className="h-4 border border-white/25 bg-[#F4F3EE]" />
          </div>
          <p className="font-mono text-[10px] font-bold text-white">+10 pantallas unificadas</p>
        </div>
      </div>

      {/* Bottom meta */}
      <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[10px] sm:text-[11px]">
        <span className="text-slate-300">Coins Tech Colombia</span>
        <span className="font-bold text-[#93C5FD]">NEXT.JS · TAILWIND · AWS</span>
      </div>
    </div>
  );
}
