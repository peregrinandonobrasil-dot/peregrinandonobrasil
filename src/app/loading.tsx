import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return <main id="conteudo" className="grid min-h-[60vh] place-items-center"><div className="flex items-center gap-3 text-sm font-semibold"><Spinner /> Preparando o caminho…</div></main>;
}
