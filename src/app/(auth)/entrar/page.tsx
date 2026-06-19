import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/auth-forms";
import { Alert } from "@/components/ui/alert";

export const metadata: Metadata = { title: "Entrar" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ erro?: string; sucesso?: string }> }) {
  const params = await searchParams;
  return <><p className="text-sm font-semibold text-accent">Bem-vindo de volta</p><h1 className="mt-2 font-display text-4xl">Entre na sua conta</h1><p className="mb-7 mt-3 text-sm leading-6 text-foreground/65">Acesse o painel para continuar organizando sua peregrinação.</p>{params.erro === "configuracao" && <Alert variant="warning" className="mb-5">A autenticação ainda precisa ser configurada pelo administrador.</Alert>}{params.sucesso === "senha-atualizada" && <Alert variant="success" className="mb-5">Senha atualizada. Você já pode entrar.</Alert>}<LoginForm /></>;
}
