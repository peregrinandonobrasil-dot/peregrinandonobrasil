import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <main id="conteudo" className="grid min-h-screen lg:grid-cols-[.9fr_1.1fr]"><aside className="hidden bg-primary p-12 text-white lg:flex lg:flex-col lg:justify-between"><BrandLogo className="text-white" showSlogan width={280} /><div><p className="font-display text-4xl leading-tight">Cada jornada começa com um caminho bem preparado.</p><p className="mt-4 max-w-lg text-white/70">Organização, acolhimento e responsabilidade para fortalecer peregrinações em todo o Brasil.</p></div><p className="text-xs text-white/60">Ambiente protegido para sua comunidade.</p></aside><section className="flex items-center justify-center px-4 py-10 sm:px-8"><div className="w-full max-w-md"><Link href="/" className="mb-8 inline-block lg:hidden"><BrandLogo width={240} /></Link>{children}</div></section></main>;
}
