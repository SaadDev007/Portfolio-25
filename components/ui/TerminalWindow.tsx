type TerminalWindowProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
};

/** Terminal console block: hollow window rings, mono title, #050705 body. */
export function TerminalWindow({
  title,
  children,
  className = "",
  bodyClassName = "",
}: TerminalWindowProps) {
  return (
    <div
      className={`overflow-hidden rounded-card border border-line bg-surface-terminal/90 backdrop-blur-md ${className}`}
    >
      <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-3">
        <div aria-hidden="true" className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full border border-primary/50" />
          <span className="h-2.5 w-2.5 rounded-full border border-primary/35" />
          <span className="h-2.5 w-2.5 rounded-full border border-primary/20" />
        </div>
        <span className="font-mono text-label-md text-ink-muted">{title}</span>
        <span aria-hidden="true" className="w-12" />
      </div>
      <div className={`p-5 font-mono text-[13px] leading-[22px] text-ink sm:text-terminal-code ${bodyClassName}`}>
        {children}
      </div>
    </div>
  );
}

type TerminalLineProps = {
  n: number;
  children?: React.ReactNode;
  indent?: 0 | 1 | 2;
};

/** One numbered code line; wraps long values under the code column. */
export function TerminalLine({ n, children, indent = 0 }: TerminalLineProps) {
  const pad = indent === 2 ? "pl-8" : indent === 1 ? "pl-4" : "";
  return (
    <div className="flex">
      <span
        aria-hidden="true"
        className="mr-4 w-5 shrink-0 select-none text-right text-primary-muted"
      >
        {String(n).padStart(2, "0")}
      </span>
      <span className={`min-w-0 break-words ${pad}`}>{children}</span>
    </div>
  );
}
