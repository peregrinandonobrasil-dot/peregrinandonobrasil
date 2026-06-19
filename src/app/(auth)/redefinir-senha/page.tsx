import type { Metadata } from "next";
import Link from "next/link";
import { ResetPasswordForm } from "@/components/auth/auth-forms";
import { Alert } from "@/components/ui/alert";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Redefinir senha" };

export default async function ResetPage() {
  let valid = false;
  if (isSupabaseConfigured()) {
    try { const supabase = await createClient(); const { data } = await supabase.auth.getClaims(); valid = Boolean(data?.claims); } catch { valid = false; }
  }
  return <><p className="text-sm font-semibold text-accent">Novo acesso</p><h1 className="mt-2 font-display text-4xl">Redefina sua senha</h1><p className="mb-7 mt-3 text-sm leading-6 text-foreground/65">Escolha uma senha segura com pelo menos 8 caracteres.</p>{valid ? <ResetPasswordForm /> : <Alert variant="warning">A sessão de recuperação não está disponível. <Link href="/recuperar-senha" className="font-semibold underline">Solicite um novo link</Link>.</Alert>}</>;
}
