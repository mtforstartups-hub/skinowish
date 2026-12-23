import { LotusAccent } from "./Icons";

interface DecorativeRuleProps {
  centered?: boolean;
  centeredOnMobile?: boolean;
  className?: string;
}

export function DecorativeRule({
  centered = false,
  centeredOnMobile = false,
  className = "",
}: DecorativeRuleProps) {
  const alignment = centered
    ? "justify-center"
    : centeredOnMobile
      ? "justify-center lg:justify-start"
      : "justify-start";

  const showLeftLine = centered
    ? "block"
    : centeredOnMobile
      ? "block lg:hidden"
      : "hidden";

  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 text-gold ${alignment} ${className}`}
    >
      <span className={`${showLeftLine} h-px w-12 bg-gold/70`} />
      <LotusAccent className="h-5 w-8 text-crimson/85" />
      <span className="h-px w-12 bg-gold/70 lg:w-16" />
    </div>
  );
}
