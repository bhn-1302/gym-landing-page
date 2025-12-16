import { PrincingCard } from "../components/ui/PricingCard";

export const Princing = () => {
  return (
    <section className="py-24 cursor-default">
      <div className="container mx-auto px-6">
        <div className="max-w-xl mb-16">
          <span className="text-primary font-semibold uppercase tracking-wider">
            Planos
          </span>

          <h2 className="mt-4 font-heading text-3xl sm:text-4xl">
            Escolha o plano ideal para você
          </h2>

          <p className="mt-4 text-muted">
            Planos flexíveis para acompanhar sua rotina e seus objetivos.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <PrincingCard
            title="Aula Experimental"
            price="Grátis"
            description="Conheça nossa estrutura e metodologia sem compromisso."
          />
          <PrincingCard
            title="Plano Mensal"
            price="R$ 99"
            period="mês"
            description="Flexibilidade total para quem quer começar agora."
          />
          <PrincingCard
            title="Plano Anual"
            price="R$ 999"
            period="ano"
            description="Flexibilidade total para quem quer começar agora."
            highlighted
          />
        </div>
      </div>
    </section>
  );
};
