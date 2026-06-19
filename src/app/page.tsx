import Link from "next/link";
import {
  BedDouble, Bus, Check, ClipboardList, FileText, Landmark, Megaphone,
  MessageCircle, Route, ShieldCheck, UserRoundCheck, UsersRound, WalletCards,
} from "lucide-react";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { Card } from "@/components/ui/card";

const trust = [
  [UsersRound, "Gestão de peregrinos"],
  [WalletCards, "Controle financeiro"],
  [Bus, "Transporte e hospedagem"],
  [MessageCircle, "Comunicação centralizada"],
];

const resources = [
  [Route, "Viagens", "Datas, roteiros e etapas reunidos em um só lugar."],
  [UsersRound, "Peregrinos", "Cadastro organizado para cuidar melhor da comunidade."],
  [ClipboardList, "Inscrições", "Acompanhamento claro de vagas e confirmações."],
  [Landmark, "Financeiro", "Visão de cobranças, pagamentos e pendências."],
  [Bus, "Transporte", "Veículos, assentos e embarques sob controle."],
  [BedDouble, "Hospedagem", "Quartos e acomodações distribuídos com clareza."],
  [FileText, "Documentos", "Arquivos importantes associados à jornada."],
  [Megaphone, "Avisos", "Informações importantes para todos, sem desencontros."],
];

export default function Home() {
  return (
    <>
      <PublicHeader />
      <main id="conteudo" className="flex-1">
        <section className="overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">Tecnologia a serviço da peregrinação</span>
              <h1 className="mt-6 max-w-3xl font-display text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">Organize cada etapa. Fortaleça cada peregrinação.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground/75">Planeje viagens, acompanhe peregrinos e centralize a operação para dedicar mais tempo ao que realmente importa: a experiência da comunidade.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/cadastrar" className="rounded-lg bg-primary px-6 py-3 text-center font-semibold text-white hover:bg-primary/90">Começar agora</Link>
                <Link href="#recursos" className="rounded-lg border px-6 py-3 text-center font-semibold hover:bg-muted">Conhecer recursos</Link>
              </div>
            </div>
            <div className="relative rounded-3xl bg-primary p-4 shadow-2xl sm:p-7">
              <div className="absolute -right-12 -top-12 size-36 rounded-full bg-[#C5A46D]/30 blur-2xl" />
              <div className="relative rounded-2xl bg-[#FBF8F2] p-5">
                <div className="flex items-center justify-between border-b pb-4">
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-accent">Demonstração</p><p className="mt-1 font-display text-xl">Caminho da Esperança</p></div>
                  <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success">Inscrições abertas</span>
                </div>
                <div className="grid grid-cols-2 gap-3 py-5">
                  {["86 peregrinos", "4 veículos", "72% recebido", "12 quartos"].map((item) => <div key={item} className="rounded-xl border bg-white p-3 text-sm font-semibold">{item}</div>)}
                </div>
                <div className="rounded-xl bg-muted p-4"><p className="text-xs text-foreground/60">Próxima etapa</p><p className="mt-1 font-semibold">Confirmar lista de embarque</p><div className="mt-3 h-2 rounded-full bg-secondary"><div className="h-2 w-3/4 rounded-full bg-accent" /></div></div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Benefícios principais" className="border-y bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
            {trust.map(([Icon, label]) => <div key={label as string} className="flex items-center gap-3 text-sm font-semibold"><Icon className="size-5 text-primary" aria-hidden="true" /><span>{label as string}</span></div>)}
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
            <div><p className="font-semibold text-accent">Da dispersão à clareza</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">A organização não precisa pesar na jornada.</h2><p className="mt-5 leading-7 text-foreground/70">Quando a operação cresce, informações importantes acabam espalhadas. A plataforma nasce para devolver visão, segurança e tranquilidade à equipe.</p></div>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Planilhas dispersas", "Cobranças sem controle", "Informações desencontradas", "Documentos espalhados"].map((problem) => <Card key={problem} className="flex items-center gap-3 p-4"><Check className="size-5 text-accent" /><span className="font-semibold">{problem}</span></Card>)}
            </div>
          </div>
        </section>

        <section id="recursos" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="font-semibold text-accent">Recursos essenciais</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">Uma visão integrada de toda a peregrinação.</h2></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{resources.map(([Icon, title, description]) => <Card key={title as string} className="p-5 transition hover:-translate-y-1 hover:shadow-md"><Icon className="size-7 text-primary" /><h3 className="mt-4 font-display text-xl">{title as string}</h3><p className="mt-2 text-sm leading-6 text-foreground/65">{description as string}</p></Card>)}</div></div>
        </section>

        <section id="como-funciona" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl text-center"><p className="font-semibold text-accent">Como funciona</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">Da ideia à chegada, em três passos.</h2><div className="mt-12 grid gap-5 text-left md:grid-cols-3">{[["01", "Crie a peregrinação", "Defina informações, roteiro e capacidade."], ["02", "Organize a comunidade", "Cadastre peregrinos e distribua responsabilidades."], ["03", "Acompanhe toda a jornada", "Tenha pendências e avanços sempre visíveis."]].map(([n,t,d]) => <Card key={n} className="p-6"><span className="font-display text-3xl text-[#C5A46D]">{n}</span><h3 className="mt-5 font-display text-xl">{t}</h3><p className="mt-2 text-sm leading-6 text-foreground/65">{d}</p></Card>)}</div></div>
        </section>

        <section id="seguranca" className="scroll-mt-24 bg-primary px-4 py-20 text-white sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><ShieldCheck className="size-10 text-[#D8C8AE]" /><h2 className="mt-5 font-display text-3xl sm:text-4xl">Segurança pensada desde a fundação.</h2><p className="mt-4 leading-7 text-white/75">A evolução da plataforma parte de princípios claros de privacidade e responsabilidade.</p></div><div className="grid gap-3 sm:grid-cols-2">{["Isolamento por organização", "Permissões por perfil", "Histórico de ações", "Proteção de dados"].map((item) => <div key={item} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-4"><UserRoundCheck className="size-5 text-[#C5A46D]" /><span className="font-semibold">{item}</span></div>)}</div></div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8"><div className="mx-auto max-w-5xl rounded-3xl bg-[#D8C8AE] px-6 py-12 text-center sm:px-12"><h2 className="font-display text-3xl sm:text-4xl">Sua próxima peregrinação pode começar mais organizada.</h2><p className="mx-auto mt-4 max-w-2xl text-foreground/70">Prepare a estrutura hoje para cuidar melhor de cada pessoa amanhã.</p><Link href="/cadastrar" className="mt-7 inline-flex rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90">Criar minha conta</Link></div></section>
      </main>
      <PublicFooter />
    </>
  );
}
