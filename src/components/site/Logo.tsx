export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <span className="grid size-9 place-items-center bg-primary font-display text-sm font-extrabold tracking-tighter text-primary-foreground">
        KGC
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="font-display text-[15px] font-bold tracking-tight text-on-dark">KGC</span>
        <span className="tech text-[10px] uppercase tracking-[0.16em] text-on-dark-muted">
          Consulting · Engineering
        </span>
      </span>
    </span>
  );
}
