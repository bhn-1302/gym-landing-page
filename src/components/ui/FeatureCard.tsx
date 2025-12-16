import type { ReactNode } from "react";

interface FeatureCardProps {
  icon?: ReactNode;
  title: string;
  description: string;
}

export const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-transform hover:-translate-y-1">
      {icon && <div className="mb-4 text-primary">{icon}</div>}

      <h3 className="font-heading text-xl mb-2">{title}</h3>

      <p className="text-muted text-sm leading-relaxed">{description}</p>
    </div>
  );
};
