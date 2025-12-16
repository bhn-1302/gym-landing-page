import type { ReactNode } from "react";
import { Button } from "./Button";

interface PricingCardProps {
  title: string;
  price: string;
  period?: string;
  description: string;
  highlighted?: boolean;
  children?: ReactNode;
}

export const PrincingCard = ({
  title,
  price,
  period,
  description,
  highlighted = false,
  children,
}: PricingCardProps) => {
  return (
    <div
      className={`relative rounded-2xl p-8 border transition-transform hover:translate-y-1 ${
        highlighted
          ? "border-primary bg-zinc-900"
          : "border-zinc-800 bg-zinc-900/50"
      }`}
    >
      {highlighted && (
        <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-black">
          Mais vantajoso
        </span>
      )}

      <h3 className="font-heading text-2xl mb-2">{title}</h3>

      <p className="text-muted mb-6">{description}</p>

      <div className="mb-6">
        <span className="text-4xl font-bold">{price}</span>
        {period && <span className="text-muted ml-1">/{period}</span>}
      </div>

      {children}

      <Button
        className="mt-6 w-full cursor-pointer"
        variant={highlighted ? "primary" : "outline"}
      >
        Começar agora
      </Button>
    </div>
  );
};
