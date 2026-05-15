export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="mb-3 text-xs font-semibold uppercase leading-normal tracking-[0.96px] text-fg-subtle">
      {children}
    </h4>
  );
}
