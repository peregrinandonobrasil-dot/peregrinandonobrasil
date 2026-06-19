import Link from "next/link";
import { Menu } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";

const links = [
  ["Início", "/"],
  ["Recursos", "/#recursos"],
  ["Como funciona", "/#como-funciona"],
  ["Segurança", "/#seguranca"],
];

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Peregrinando no Brasil — início">
          <BrandLogo width={220} />
        </Link>
        <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => (
            <Link key={label} href={href} className="text-sm font-medium hover:text-primary">
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 sm:flex">
          <Link href="/entrar" className="rounded-lg px-4 py-2 text-sm font-semibold hover:bg-muted">
            Entrar
          </Link>
          <Link href="/cadastrar" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90">
            Criar conta
          </Link>
        </div>
        <details className="relative sm:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-lg border" aria-label="Abrir menu">
            <Menu aria-hidden="true" />
          </summary>
          <nav aria-label="Navegação móvel" className="absolute right-0 top-13 w-64 rounded-xl border bg-white p-3 shadow-xl">
            {links.map(([label, href]) => (
              <Link key={label} href={href} className="block rounded-lg px-3 py-3 text-sm font-medium hover:bg-muted">
                {label}
              </Link>
            ))}
            <div className="mt-2 grid gap-2 border-t pt-3">
              <Link href="/entrar" className="rounded-lg border px-4 py-2 text-center text-sm font-semibold">Entrar</Link>
              <Link href="/cadastrar" className="rounded-lg bg-primary px-4 py-2 text-center text-sm font-semibold text-white">Criar conta</Link>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
