interface PageHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
}

export function PageHeader({ kicker, title, subtitle }: PageHeaderProps) {
  return (
    <header className="border-b border-[#E5DFD3] pb-8">
      {kicker && (
        <p className="mb-3 text-xs font-medium tracking-wider text-[#57534E] uppercase">
          {kicker}
        </p>
      )}
      <h1 className="max-w-3xl font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#57534E] sm:text-lg">
          {subtitle}
        </p>
      )}
    </header>
  );
}
