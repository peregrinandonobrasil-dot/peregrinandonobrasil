import Link from "next/link";
import { BedDouble, Bus, ClipboardList, FileText, LayoutDashboard, Settings, Shield, UsersRound, WalletCards, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { LogoutButton } from "@/components/auth/logout-button";

const items = [
  [LayoutDashboard, "Visão geral", "/painel", false],
  [ClipboardList, "Viagens", "#", true],
  [UsersRound, "Peregrinos", "#", true],
  [ClipboardList, "Inscrições", "#", true],
  [WalletCards, "Financeiro", "#", true],
  [Bus, "Transporte", "#", true],
  [BedDouble, "Hospedagem", "#", true],
  [FileText, "Documentos", "#", true],
  [Shield, "Equipe", "#", true],
  [Settings, "Configurações", "#", true],
] as const;

function Navigation() {
  return <nav aria-label="Navegação do painel" className="grid gap-1">{items.map(([Icon, label, href, soon]) => <Link key={label} href={href} aria-disabled={soon} tabIndex={soon ? -1 : undefined} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold ${soon ? "cursor-not-allowed text-foreground/45" : "bg-primary/10 text-primary"}`}><Icon className="size-4" /><span className="flex-1">{label}</span>{soon && <span className="rounded-full bg-muted px-2 py-0.5 text-[0.6rem] font-bold uppercase">Em breve</span>}</Link>)}</nav>;
}

export function DashboardSidebar() {
  return <><aside className="hidden w-72 shrink-0 border-r bg-white p-5 lg:flex lg:flex-col"><BrandLogo width={230} /><div className="mt-9 flex-1"><Navigation /></div><LogoutButton /></aside><details className="group fixed left-4 top-4 z-50 lg:hidden"><summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-lg bg-primary text-white shadow-lg" aria-label="Abrir navegação"><span className="text-xl font-bold group-open:hidden">☰</span><X className="hidden group-open:block" /></summary><div className="mt-2 w-[calc(100vw-2rem)] max-w-72 rounded-xl border bg-white p-4 shadow-2xl"><BrandLogo width={220} /><div className="mt-6"><Navigation /></div><div className="mt-4 border-t pt-3"><LogoutButton /></div></div></details></>;
}
