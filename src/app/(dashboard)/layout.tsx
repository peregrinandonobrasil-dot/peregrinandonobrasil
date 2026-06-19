import { redirect } from "next/navigation";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured()) redirect("/entrar?erro=configuracao");
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/entrar");
  const claims = data.claims as { email?: string; user_metadata?: { full_name?: string } };
  const name = claims.user_metadata?.full_name || claims.email || "Peregrino";

  return <div className="flex min-h-screen bg-[#F7F3EC]"><DashboardSidebar /><div className="min-w-0 flex-1"><DashboardHeader name={name} /><main id="conteudo" className="p-5 sm:p-8">{children}</main></div></div>;
}
