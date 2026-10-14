/** 6px live status dot with a radial ping (DESIGN.md active indicator). */
// `pings` limits the ping to a few cycles so it doesn't compete with other
// looping effects in the same viewport (0 = loop forever).
export function StatusDot({ ping = true, pings = 0 }: { ping?: boolean; pings?: number }) {
  return (
    <span aria-hidden="true" className="relative flex h-1.5 w-1.5 shrink-0">
      {ping && (
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"
          style={pings ? { animationIterationCount: pings } : undefined}
        />
      )}
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_6px_rgba(6,249,6,0.9)]" />
    </span>
  );
}
