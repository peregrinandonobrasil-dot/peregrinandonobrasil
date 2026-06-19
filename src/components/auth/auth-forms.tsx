"use client";

import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useActionState, useState } from "react";
import {
  loginAction, recoverAction, registerAction, resetPasswordAction, type AuthState,
} from "@/app/(auth)/actions";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";

const initialState: AuthState = {};

function Message({ state }: { state: AuthState }) {
  if (!state.message) return null;
  return <Alert variant={state.status === "success" ? "success" : "danger"}>{state.message}</Alert>;
}

function PasswordField({ id, label = "Senha", autoComplete = "current-password" }: { id: string; label?: string; autoComplete?: string }) {
  const [visible, setVisible] = useState(false);
  return <div className="grid gap-2"><Label htmlFor={id}>{label}</Label><div className="relative"><Input id={id} name={id} type={visible ? "text" : "password"} autoComplete={autoComplete} required minLength={label === "Senha" && autoComplete === "current-password" ? undefined : 8} className="pr-12" /><button type="button" onClick={() => setVisible((value) => !value)} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-foreground/60 hover:text-foreground" aria-label={visible ? "Ocultar senha" : "Mostrar senha"}>{visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></div>;
}

function Submit({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return <Button type="submit" disabled={pending} className="w-full">{pending && <Spinner className="size-4" />}{children}</Button>;
}

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState);
  return <form action={action} className="grid gap-5"><Message state={state} /><div className="grid gap-2"><Label htmlFor="email">E-mail</Label><Input id="email" name="email" type="email" autoComplete="email" required /></div><PasswordField id="password" /><div className="text-right"><Link href="/recuperar-senha" className="text-sm font-semibold text-primary hover:underline">Esqueci minha senha</Link></div><Submit pending={pending}>Entrar</Submit><p className="text-center text-sm text-foreground/65">Ainda não tem conta? <Link href="/cadastrar" className="font-semibold text-primary hover:underline">Criar conta</Link></p></form>;
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, initialState);
  return <form action={action} className="grid gap-5"><Message state={state} /><div className="grid gap-2"><Label htmlFor="fullName">Nome completo</Label><Input id="fullName" name="fullName" autoComplete="name" required /></div><div className="grid gap-2"><Label htmlFor="email">E-mail</Label><Input id="email" name="email" type="email" autoComplete="email" required /></div><PasswordField id="password" label="Senha" autoComplete="new-password" /><PasswordField id="confirmation" label="Confirmar senha" autoComplete="new-password" /><label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" name="terms" required className="mt-1 size-4 accent-[#53675B]" /><span>Li e aceito os <Link href="/termos" className="font-semibold text-primary hover:underline">Termos</Link> e a <Link href="/privacidade" className="font-semibold text-primary hover:underline">Política de Privacidade</Link>.</span></label><Submit pending={pending}>Criar conta</Submit><p className="text-center text-sm text-foreground/65">Já tem conta? <Link href="/entrar" className="font-semibold text-primary hover:underline">Entrar</Link></p></form>;
}

export function RecoverForm() {
  const [state, action, pending] = useActionState(recoverAction, initialState);
  return <form action={action} className="grid gap-5"><Message state={state} /><div className="grid gap-2"><Label htmlFor="email">E-mail</Label><Input id="email" name="email" type="email" autoComplete="email" required /></div><Submit pending={pending}>Enviar instruções</Submit><Link href="/entrar" className="text-center text-sm font-semibold text-primary hover:underline">Voltar para entrar</Link></form>;
}

export function ResetPasswordForm() {
  const [state, action, pending] = useActionState(resetPasswordAction, initialState);
  return <form action={action} className="grid gap-5"><Message state={state} /><PasswordField id="password" label="Nova senha" autoComplete="new-password" /><PasswordField id="confirmation" label="Confirmar nova senha" autoComplete="new-password" /><Submit pending={pending}>Atualizar senha</Submit></form>;
}
