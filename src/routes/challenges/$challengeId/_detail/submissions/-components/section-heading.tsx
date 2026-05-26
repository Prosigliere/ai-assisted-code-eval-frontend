export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-xs font-semibold uppercase leading-normal tracking-[0.96px] text-fg-subtle">
      {children}
    </h3>
  );
}
