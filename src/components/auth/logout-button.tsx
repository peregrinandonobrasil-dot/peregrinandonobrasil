import { LogOut } from "lucide-react";
import { logoutAction } from "@/app/(auth)/actions";

export function LogoutButton() {
  return <form action={logoutAction}><button type="submit" className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-foreground/70 hover:bg-muted hover:text-foreground"><LogOut className="size-4" />Sair</button></form>;
}
