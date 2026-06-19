"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { SupabaseConfigError } from "@/lib/supabase/config";

export type AuthState = { status?: "error" | "success"; message?: string };

const emailSchema = z.string().trim().email("Informe um e-mail válido.");
const passwordSchema = z.string().min(8, "A senha deve ter pelo menos 8 caracteres.");

function configMessage(error: unknown): AuthState | null {
  return error instanceof SupabaseConfigError
    ? { status: "error", message: "Configuração de autenticação pendente. Contate o administrador." }
    : null;
}

async function appOrigin() {
  const headerStore = await headers();
  return headerStore.get("origin") || "http://localhost:3000";
}

export async function loginAction(_: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = z.object({ email: emailSchema, password: z.string().min(1, "Informe sua senha.") }).safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message };

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword(parsed.data);
    if (error) return { status: "error", message: "E-mail ou senha inválidos." };
  } catch (error) {
    return configMessage(error) || { status: "error", message: "Não foi possível entrar agora. Tente novamente." };
  }
  redirect("/painel");
}

export async function registerAction(_: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = z.object({
    fullName: z.string().trim().min(3, "Informe seu nome completo."),
    email: emailSchema,
    password: passwordSchema,
    confirmation: z.string(),
    terms: z.literal("on", { error: "Aceite os Termos e a Política de Privacidade." }),
  }).refine((data) => data.password === data.confirmation, { message: "As senhas não coincidem.", path: ["confirmation"] }).safeParse({
    fullName: formData.get("fullName"), email: formData.get("email"), password: formData.get("password"), confirmation: formData.get("confirmation"), terms: formData.get("terms"),
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message };

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        data: { full_name: parsed.data.fullName },
        emailRedirectTo: `${await appOrigin()}/auth/callback?next=/painel`,
      },
    });
    if (error) return { status: "error", message: "Não foi possível criar a conta com estes dados." };
    if (!data.session) return { status: "success", message: "Conta criada. Verifique seu e-mail para confirmar o acesso." };
  } catch (error) {
    return configMessage(error) || { status: "error", message: "Não foi possível criar a conta agora." };
  }
  redirect("/painel");
}

export async function recoverAction(_: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = emailSchema.safeParse(formData.get("email"));
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message };
  try {
    const supabase = await createClient();
    await supabase.auth.resetPasswordForEmail(parsed.data, {
      redirectTo: `${await appOrigin()}/auth/callback?next=/redefinir-senha`,
    });
  } catch (error) {
    const config = configMessage(error);
    if (config) return config;
  }
  return { status: "success", message: "Se o e-mail estiver cadastrado, enviaremos as instruções de recuperação." };
}

export async function resetPasswordAction(_: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = z.object({ password: passwordSchema, confirmation: z.string() }).refine((data) => data.password === data.confirmation, { message: "As senhas não coincidem." }).safeParse({ password: formData.get("password"), confirmation: formData.get("confirmation") });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message };
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    if (!data?.claims) return { status: "error", message: "Link de recuperação inválido ou expirado." };
    const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
    if (error) return { status: "error", message: "Não foi possível atualizar a senha." };
  } catch (error) {
    return configMessage(error) || { status: "error", message: "Não foi possível atualizar a senha." };
  }
  redirect("/entrar?sucesso=senha-atualizada");
}

export async function logoutAction() {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch {
    // A saída local continua segura mesmo se o serviço estiver indisponível.
  }
  redirect("/entrar");
}
