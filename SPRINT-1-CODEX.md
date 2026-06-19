# Sprint 1 — Fundação visual, autenticação e estrutura protegida

Trabalhe exclusivamente no projeto aberto `peregrinandonobrasil`.

## Objetivo

Implementar a Sprint 1 — Fundação visual, autenticação e estrutura protegida da plataforma SaaS Peregrinando no Brasil.

## Regras obrigatórias

1. Analise todos os arquivos atuais antes de alterar qualquer coisa.
2. Nunca apague a pasta `.git`.
3. Não altere arquivos fora da pasta atual.
4. Não crie nem exponha senhas, chaves secretas ou `service_role`.
5. Não adicione `.env.local` ao Git.
6. Entregue arquivos completos, não fragmentos ou diffs.
7. Não crie tabelas nem execute SQL nesta sprint.
8. Não use `middleware.ts`. Este projeto usa Next.js 16; utilize `src/proxy.ts`.
9. Utilize App Router, Server Components e Server Actions.
10. Execute lint e build antes de finalizar.
11. Corrija todos os erros encontrados.
12. Não faça commit diretamente em `main`.

## Git

- Confirme que o working tree está limpo.
- Execute `git checkout main`.
- Execute `git pull origin main`.
- Crie a branch com `git checkout -b sprint-1-fundacao`.

## Identidade visual

Nome: Peregrinando no Brasil  
Slogan: Organizando viagens, fortalecendo peregrinações.

Paleta:
- Verde Peregrino: `#53675B`
- Areia do Caminho: `#D8C8AE`
- Terracota Peregrina: `#B96F52`
- Luz do Santuário: `#F5F0E7`
- Marrom Relicário: `#4B4038`
- Dourado Vela: `#C5A46D`

Tipografia:
- Títulos e marca: Marcellus
- Interface e textos: Manrope

Use `next/font/google`.

Crie variáveis CSS semânticas em `src/app/globals.css`: background, foreground, primary, primary-foreground, secondary, accent, muted, border, destructive, success e warning.

Garanta responsividade mobile-first, contraste acessível, foco visível, estados hover/active/disabled, redução de movimento e sem modo escuro nesta sprint.

## Marca

Crie:
- `src/components/brand/brand-symbol.tsx`
- `src/components/brand/brand-logo.tsx`

O símbolo deve ser SVG inline, original, minimalista, com portal/arco, caminho em espaço negativo e ponto de luz dourado. Não use cruz grande, ônibus, avião, mala ou mapa.

`BrandLogo` deve aceitar variantes horizontal, vertical e somente símbolo, opção de slogan, classes adicionais e largura configurável.

## Utilitários e UI

Crie `src/lib/utils.ts` com função `cn` usando `clsx` e `tailwind-merge`.

Crie:
- `src/components/ui/button.tsx`
- `src/components/ui/input.tsx`
- `src/components/ui/label.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/alert.tsx`
- `src/components/ui/spinner.tsx`

Não instale biblioteca externa de componentes.

## Layout público

Crie:
- `src/components/layout/public-header.tsx`
- `src/components/layout/public-footer.tsx`

Cabeçalho com logo, links Início, Recursos, Como funciona e Segurança, botões Entrar e Criar conta e menu mobile acessível.

Rodapé com logo, slogan, navegação institucional, copyright dinâmico, aviso de proteção de dados e links para Privacidade e Termos.

## Página inicial

Substitua `src/app/page.tsx`.

Inclua:
1. Hero com o título “Organize cada etapa. Fortaleça cada peregrinação.”, descrição, CTA “Começar agora”, CTA “Conhecer recursos” e painel ilustrativo com dados fictícios identificados como demonstração.
2. Faixa de confiança: Gestão de peregrinos, Controle financeiro, Transporte e hospedagem e Comunicação centralizada.
3. Problema e solução: planilhas dispersas, cobranças sem controle, informações desencontradas e documentos espalhados.
4. Recursos: Viagens, Peregrinos, Inscrições, Financeiro, Transporte, Hospedagem, Documentos e Avisos.
5. Como funciona: Crie a peregrinação, Organize a comunidade e Acompanhe toda a jornada.
6. Segurança: isolamento por organização, permissões por perfil, histórico de ações e proteção de dados.
7. CTA final.

Não use dados reais.

## Layout global

Atualize `src/app/layout.tsx` com:
- idioma `pt-BR`;
- título padrão “Peregrinando no Brasil”;
- template de títulos;
- descrição institucional;
- Open Graph;
- viewport;
- Marcellus e Manrope;
- antialiasing;
- estrutura acessível.

Crie:
- `src/app/not-found.tsx`
- `src/app/error.tsx`
- `src/app/loading.tsx`

A página de erro deve ser Client Component.

## Supabase SSR

Atualize `.env.example` para:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Aceite fallback temporário de `NEXT_PUBLIC_SUPABASE_ANON_KEY`, priorizando `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

Crie:
- `src/lib/supabase/config.ts`
- `src/lib/supabase/client.ts`
- `src/lib/supabase/server.ts`
- `src/lib/supabase/proxy.ts`
- `src/proxy.ts`

Requisitos:
- clientes separados para browser e servidor;
- cookies com `@supabase/ssr`;
- Proxy atualizando sessão;
- usar `supabase.auth.getClaims()` para validação no servidor;
- não usar `getSession()` como validação de segurança no Proxy;
- ignorar arquivos estáticos, imagens e favicon no matcher;
- erro controlado quando variáveis não existirem;
- build funcionando sem `.env.local`.

## Autenticação

Crie:
- `src/app/(auth)/layout.tsx`
- `src/app/(auth)/entrar/page.tsx`
- `src/app/(auth)/cadastrar/page.tsx`
- `src/app/(auth)/recuperar-senha/page.tsx`
- `src/app/(auth)/redefinir-senha/page.tsx`
- `src/app/(auth)/actions.ts`
- `src/app/auth/callback/route.ts`

Entrar:
- e-mail, senha e mostrar/ocultar senha;
- Zod;
- login Supabase;
- erro seguro;
- redirecionamento para `/painel`.

Cadastrar:
- nome completo, e-mail, senha, confirmação e aceite de Termos/Privacidade;
- mínimo 8 caracteres;
- salvar nome apenas em `user_metadata`;
- não criar tabela de perfil;
- informar confirmação por e-mail quando necessária.

Recuperar senha:
- chamada ao Supabase;
- redirecionar para `/redefinir-senha`;
- mensagem neutra.

Redefinir senha:
- validar sessão de recuperação;
- nova senha e confirmação;
- atualizar senha;
- redirecionar para `/entrar` com sucesso.

Callback:
- trocar código por sessão;
- validar destino;
- impedir open redirect;
- fallback `/painel`.

Use Server Actions sempre que possível.

## Painel protegido

Crie:
- `src/app/(dashboard)/layout.tsx`
- `src/app/(dashboard)/painel/page.tsx`
- `src/components/layout/dashboard-sidebar.tsx`
- `src/components/layout/dashboard-header.tsx`
- `src/components/auth/logout-button.tsx`

Requisitos:
- somente autenticado;
- não autenticado vai para `/entrar`;
- exibir `user_metadata.full_name`, com fallback para e-mail;
- logout funcional;
- sidebar responsiva;
- itens: Visão geral, Viagens, Peregrinos, Inscrições, Financeiro, Transporte, Hospedagem, Documentos, Equipe e Configurações;
- apenas Visão geral funcional;
- demais marcados “Em breve”;
- cards com dados de demonstração identificados.

## Páginas institucionais

Crie:
- `src/app/privacidade/page.tsx`
- `src/app/termos/page.tsx`

Use textos provisórios, claramente marcados como versão preliminar, sem inventar dados jurídicos.

## README

Atualize `README.md` com apresentação, stack, requisitos, instalação, variáveis, execução local, lint, build, estrutura de pastas, segurança, regra de nunca versionar `.env.local`, status da Sprint 1 e próximos passos.

## Validação

Execute:
- `npm run lint`
- `npm run build`
- `npm run dev`

Valide:
- `/`
- `/entrar`
- `/cadastrar`
- `/recuperar-senha`
- `/redefinir-senha`
- `/painel`
- `/privacidade`
- `/termos`

Sem variáveis Supabase:
- página inicial abre;
- build funciona;
- autenticação mostra configuração pendente de modo controlado;
- sem tela branca.

Com variáveis:
- clientes Supabase inicializam corretamente.

## Git e Pull Request

Depois:
1. Execute `git status`.
2. Não inclua `.env.local`, `.next`, `node_modules` ou temporários.
3. Execute:
   - `git add .`
   - `git commit -m "feat: implementar fundação visual e autenticação"`
   - `git push -u origin sprint-1-fundacao`
4. Crie Pull Request para `main` com título `Sprint 1: fundação visual e autenticação`.
5. Corpo do PR: resumo, arquivos principais, testes, limitações e próximos passos.
6. Não faça merge automaticamente.

## Relatório final

Informe:
- branch;
- commit;
- URL ou número do PR;
- arquivos criados e alterados;
- lint;
- build;
- rotas testadas;
- configurações manuais pendentes;
- confirmação de que nenhum segredo foi versionado.
