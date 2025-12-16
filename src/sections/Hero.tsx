import { Button } from "../components/ui/Button";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center bg-linear-to-b from-black to-zinc-900 cursor-default">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <span className="text-primary font-semibold uppercase tracking-wider">
            Treine melhor. Viva melhor.
          </span>

          <h1 className="mt-4 font-heading text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Transforme seu corpo <br />
            <span className="text-primary">com o treino de verdade</span>
          </h1>

          <p className="mt-6 text-muted text-lg">
            Estrutura completa, acompanhamento profissional e planos que cabem
            no seu bolso. Aqui, seu resultado é prioridade.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button className="cursor-pointer">Matricule-se agora</Button>
            <Button className="cursor-pointer" variant="outline">Agendar visita</Button>
          </div>
        </div>
      </div>
    </section>
  );
};
