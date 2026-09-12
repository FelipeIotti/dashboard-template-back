# back-io.template

Template de API REST em **Fastify + TypeScript**, com Prisma e PostgreSQL.

A estrutura é modular por domínio — `modules/<domínio>/controllers/<recurso>/` — com um arquivo por operação (`create`, `edit`, `delete`, `list`, `get-by-id`), as rotas declaradas em `routes.ts` e o schema Zod do recurso ao lado, em `schemas/`. Cada controller faz uma coisa, e o roteamento não precisa ser lido para saber o que existe.

**O que já vem pronto**

- Autenticação JWT com refresh token em cookie, e hash de senha com bcrypt
- Validação de entrada e saída com Zod, via `fastify-type-provider-zod` — o mesmo schema tipa o handler e documenta a rota
- OpenAPI gerado a partir desses schemas, servido pelo Swagger UI
- Internacionalização das mensagens de erro com `fastify-i18n`
- CORS e cookies configurados

**Stack** — Fastify · TypeScript · Prisma · PostgreSQL · Zod · JWT · Swagger
