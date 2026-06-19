import { Bell } from "lucide-react";

export function DashboardHeader({ name }: { name: string }) {
  return <header className="flex min-h-20 items-center justify-between border-b bg-white px-5 pl-20 sm:px-8 sm:pl-20 lg:pl-8"><div><p className="text-xs text-foreground/55">Peregrinando no Brasil</p><p className="font-display text-xl">Olá, {name}</p></div><button type="button" aria-label="Notificações" disabled className="flex size-10 items-center justify-center rounded-full border text-foreground/45"><Bell className="size-4" /></button></header>;
}
