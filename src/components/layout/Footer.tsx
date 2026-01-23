export const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 py-8 cursor-default">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-muted text-sm">
          © {new Date().getFullYear()} Academia. Todos os direitos reservados.
        </span>
        <span className="text-muted text-sm">
          Página modelo para demonstração.
        </span>

        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-primary transition-colors">
            Instagram
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            WhatsApp
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Endereço
          </a>
        </div>
      </div>
    </footer>
  );
}
