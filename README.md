# Peregrinando no Brasil

Plataforma SaaS para organizar viagens, acompanhar peregrinos e fortalecer peregrinações. A proposta é centralizar a operação da comunidade — inscrições, financeiro, transporte, hospedagem, documentos e comunicação — em uma experiência simples e segura.

> Organizando viagens, fortalecendo peregrinações.

## Stack

- Next.js 16 com App Router, Server Components, Server Actions e Proxy
- React 19 e TypeScript
- Tailwind CSS 4
- Supabase Auth com `@supabase/ssr`
- Zod para validação
- Lucide React para ícones
- ESLint

## Requisitos

- Node.js 20.9 ou superior
- npm
- Projeto Supabase para testar autenticação real

## Instalação

```bash
git clone https://github.com/peregrinandonobrasil-dot/peregrinandonobrasil.git
cd peregrinandonobrasil
npm install
```

Copie o arquivo de exemplo e preencha apenas com as chaves públicas do projeto Supabase:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

`NEXT_PUBLIC_SUPABASE_ANON_KEY` é aceito temporariamente como fallback, mas a chave publicável é priorizada. Nunca use `service_role` no frontend.

## Execução local

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Qualidade

```bash
npm run lint
npm run build
```

O build funciona sem `.env.local`. Nesse cenário, as páginas públicas permanecem disponíveis e os fluxos de autenticação exibem uma mensagem controlada de configuração pendente.

## Estrutura principal

```text
src/
├── app/
│   ├── (auth)/             # Entrar, cadastrar e recuperar acesso
│   ├── (dashboard)/        # Área autenticada
│   ├── auth/callback/      # Callback do Supabase
│   ├── privacidade/        # Texto institucional preliminar
│   └── termos/             # Texto institucional preliminar
├── components/
│   ├── auth/               # Formulários e logout
│   ├── brand/              # Símbolo e assinatura visual
│   ├── layout/             # Layouts público e protegido
│   └── ui/                 # Componentes básicos
├── lib/
│   ├── supabase/           # Clientes browser, servidor e Proxy
│   └── utils.ts            # Utilitário de classes
└── proxy.ts                # Atualização de sessão e proteção de rotas
```

## Segurança

- O servidor e o Proxy validam autenticação com `supabase.auth.getClaims()`.
- Server Actions validam entradas e não retornam detalhes sensíveis de erros.
- O callback aceita apenas destinos internos conhecidos, evitando open redirect.
- O nome é salvo somente em `user_metadata`; esta sprint não cria tabelas.
- O painel também valida autenticação no layout, sem depender somente do Proxy.
- `.env.local`, `.next` e `node_modules` são ignorados pelo Git.

### Nunca versione `.env.local`

O arquivo contém configurações do ambiente e deve permanecer local. Não adicione senhas, chaves privadas ou `service_role` a arquivos `NEXT_PUBLIC_*`.

## Sprint 1

Implementado:

- identidade visual e design responsivo;
- página inicial institucional;
- componentes reutilizáveis;
- autenticação por e-mail e senha;
- cadastro, recuperação e redefinição de senha;
- sessão SSR e Proxy do Next.js 16;
- painel protegido demonstrativo;
- páginas preliminares de Privacidade e Termos;
- estados globais de carregamento, erro e página não encontrada.

## Configuração manual do Supabase

1. Configure a URL do site e os redirects permitidos no Supabase Auth.
2. Inclua localmente `http://localhost:3000/auth/callback`.
3. Em produção, inclua o callback do domínio oficial.
4. Defina as duas variáveis públicas no ambiente de hospedagem.
5. Revise o template e a política de confirmação de e-mail.

## Próximos passos

- modelagem multi-organização e políticas RLS;
- perfis e permissões por função;
- módulos operacionais de viagens e peregrinos;
- trilha de auditoria;
- revisão jurídica dos textos institucionais;
- testes automatizados e observabilidade.
