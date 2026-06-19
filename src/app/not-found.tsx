import Link from "next/link";
import { BrandSymbol } from "@/components/brand/brand-symbol";

export default function NotFound() {
  return <main id="conteudo" className="grid min-h-screen place-items-center px-4 text-center"><div><BrandSymbol className="mx-auto w-20" /><p className="mt-6 text-sm font-semibold text-accent">Erro 404</p><h1 className="mt-2 font-display text-4xl">Este caminho não foi encontrado.</h1><p className="mt-4 text-foreground/70">Volte ao início para continuar sua jornada.</p><Link href="/" className="mt-7 inline-flex rounded-lg bg-primary px-5 py-3 font-semibold text-white">Voltar ao início</Link></div></main>;
}
