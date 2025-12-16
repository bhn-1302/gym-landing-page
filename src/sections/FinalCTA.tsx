import { Button } from "../components/ui/Button";

export const FinalCTA = () => {
  return (
    <section className="py-24 bg-linear-to-t from-black to-zinc-900 cursor-default">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-heading text-3xl sm:text-4xl mb-4">
          Pronto para transformar seu corpo?
        </h2>

        <p className="text-muted max-w-xl mx-auto mb-8">
          Dê o primeiro passo hoje mesmo. Treine em um ambiente preparado para
          extrair o seu melhor, com acompanhamento profissional.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="cursor-pointer">Começar agora</Button>

          <Button className="cursor-pointer" variant="outline">Falar com um consultor</Button>
        </div>
      </div>
    </section>
  );
};
