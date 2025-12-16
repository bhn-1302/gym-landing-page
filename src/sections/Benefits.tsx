import { FeatureCard } from "../components/ui/FeatureCard";

export const Benefits = () => {
  return (
    <section className="py-24 bg-zinc-950 cursor-default">
      <div className="container mx-auto px-6">
        <div className="max-w-xl mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider">
            Diferenciais
          </span>

          <h2 className="mt-4 font-heading text-3xl sm:text-4xl">
            Muito mais que uma academia
          </h2>

          <p className="mt-4 text-muted">
            Aqui você encontra estrutura, acompanhamento e motivação para
            atingir seus objetivos de forma consistente.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
          <FeatureCard
            title="Treinos Personalizados"
            description="Programas de treino adaptados ao seu nível e objetivo, com acompanhamento profissional."
          />
          <FeatureCard
            title="Equipamentos Modernos"
            description="Máquinas de última geração para garantir segurança e performance."
          />
          <FeatureCard
            title="Ambiente Motivador"
            description="Espaço pensado para manter você focado e motivado todos os dias."
          />
        </div>
      </div>
    </section>
  );
};
