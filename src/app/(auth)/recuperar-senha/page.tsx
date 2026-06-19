import type { Metadata } from "next";
import { RecoverForm } from "@/components/auth/auth-forms";

export const metadata: Metadata = { title: "Recuperar senha" };
export default function RecoverPage() { return <><p className="text-sm font-semibold text-accent">Recuperação de acesso</p><h1 className="mt-2 font-display text-4xl">Esqueceu sua senha?</h1><p className="mb-7 mt-3 text-sm leading-6 text-foreground/65">Informe seu e-mail. Se houver uma conta, enviaremos um link seguro.</p><RecoverForm /></>; }
