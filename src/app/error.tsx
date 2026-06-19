"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main id="conteudo" className="grid min-h-screen place-items-center px-4 text-center"><div><p className="text-sm font-semibold text-destructive">Algo não saiu como esperado</p><h1 className="mt-2 font-display text-4xl">Não foi possível concluir esta etapa.</h1><p className="mt-4 text-foreground/70">Tente novamente. Se o problema continuar, volte mais tarde.</p><Button className="mt-7" onClick={reset}>Tentar novamente</Button></div></main>;
}
