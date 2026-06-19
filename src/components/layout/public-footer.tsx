import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";

export function PublicFooter() {
  return (
    <footer className="border-t bg-[#EDE4D6]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="md:col-span-1">
          <BrandLogo showSlogan width={255} />
        </div>
        <nav aria-label="Navegação institucional" className="grid content-start gap-3 text-sm">
          <span className="font-semibold">Institucional</span>
          <Link href="/#recursos" className="hover:text-primary">Recursos</Link>
          <Link href="/#seguranca" className="hover:text-primary">Segurança</Link>
          <Link href="/privacidade" className="hover:text-primary">Privacidade</Link>
          <Link href="/termos" className="hover:text-primary">Termos</Link>
        </nav>
        <div className="text-sm leading-6 text-foreground/75">
          <p className="font-semibold text-foreground">Proteção de dados</p>
          <p className="mt-2">Projetado para organizar informações com responsabilidade, controle de acesso e transparência.</p>
        </div>
      </div>
      <div className="border-t px-4 py-5 text-center text-xs text-foreground/65">
        © {new Date().getFullYear()} Peregrinando no Brasil. Todos os direitos reservados.
      </div>
    </footer>
  );
}
