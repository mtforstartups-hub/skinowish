import { LotusAccent } from "./Icons";

interface DecorativeRuleProps {
  centered?: boolean;
  className?: string;
}

export function DecorativeRule({
  centered = false,
  className = "",
}: DecorativeRuleProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-3 text-gold ${
        centered ? "justify-center" : "justify-start"
      } ${className}`}
    >
      {centered && <span className="h-px w-12 bg-gold/70" />}
      <LotusAccent className="h-5 w-8 text-crimson/85" />
      <span className="h-px w-16 bg-gold/70" />
    </div>
  );
}
