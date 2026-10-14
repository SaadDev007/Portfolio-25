// Content rail: max 1280px, DESIGN.md canvas margins (1.25rem / 2rem / 3rem).
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-rail px-5 md:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
