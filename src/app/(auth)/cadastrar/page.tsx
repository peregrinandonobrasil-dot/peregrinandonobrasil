import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/auth-forms";

export const metadata: Metadata = { title: "Criar conta" };
export default function RegisterPage() { return <><p className="text-sm font-semibold text-accent">Comece sua jornada</p><h1 className="mt-2 font-display text-4xl">Crie sua conta</h1><p className="mb-7 mt-3 text-sm leading-6 text-foreground/65">Use seus dados para preparar o acesso à plataforma.</p><RegisterForm /></>; }
