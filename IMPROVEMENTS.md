# 🚀 Melhorias Pendentes - Avocado HP API

> Documento de rastreamento de melhorias para transformar a API em production-ready

Última atualização: 2025-11-13

---

## 📊 Status Geral

| Categoria | Implementado | Pendente | % Completo |
|-----------|--------------|----------|------------|
| Segurança | 2/5 | 3 | 40% |
| Arquitetura | 1/4 | 3 | 25% |
| Testes | 0/3 | 3 | 0% |
| Features | 4/7 | 3 | 57% |
| Infraestrutura | 5/6 | 1 | 83% |
| Documentação | 1/3 | 2 | 33% |

---

## 🔴 Prioridade ALTA

### 1. Plugins de Segurança
**Esforço:** Baixo (2-4 horas)
**Impacto:** Alto
**Status:** ❌ Não Iniciado

#### Tarefas:
- [ ] Instalar `@fastify/helmet`
- [ ] Configurar helmet plugin
- [ ] Instalar `@fastify/rate-limit`
- [ ] Configurar rate limiting (global + por rota)
- [ ] Instalar `@fastify/compress`
- [ ] Configurar compressão (gzip/brotli)

#### Instalação:
```bash
npm install @fastify/helmet @fastify/rate-limit @fastify/compress
```

#### Implementação:
```typescript
// src/plugins/helmet.ts
// src/plugins/rate-limit.ts
// src/plugins/compress.ts

// Registrar em app.ts (após request-id, antes de rotas)
app.register(helmetPlugin)
app.register(rateLimitPlugin)
app.register(compressPlugin)
```

#### Referências:
- [Helmet Docs](https://github.com/fastify/fastify-helmet)
- [Rate Limit Docs](https://github.com/fastify/fastify-rate-limit)
- [Compress Docs](https://github.com/fastify/fastify-compress)

---

### 2. Graceful Shutdown
**Esforço:** Médio (4-6 horas)
**Impacto:** Alto
**Status:** ❌ Não Iniciado

#### Tarefas:
- [ ] Adicionar handlers SIGTERM/SIGINT em `src/index.ts`
- [ ] Implementar sequência de shutdown:
  - [ ] Parar de aceitar novas requisições
  - [ ] Aguardar requisições em andamento (com timeout)
  - [ ] Fechar conexão com DB
  - [ ] Fechar servidor HTTP
  - [ ] Logar evento de shutdown
- [ ] Testar graceful shutdown com `kill -SIGTERM <pid>`

#### Implementação:
```typescript
// src/index.ts
const signals = ["SIGTERM", "SIGINT"];
for (const signal of signals) {
  process.on(signal, async () => {
    app.log.info(`Received ${signal}, starting graceful shutdown...`);
    await app.close();
    process.exit(0);
  });
}
```

#### Referências:
- [Fastify Lifecycle](https://fastify.dev/docs/latest/Reference/Lifecycle/)

---

### 3. Testes (Test Suite Completo)
**Esforço:** Alto (8-16 horas)
**Impacto:** Alto
**Status:** ❌ Não Iniciado

#### Tarefas:
- [ ] Instalar Vitest e dependências
- [ ] Criar configuração do Vitest (`vitest.config.ts`)
- [ ] Criar testes unitários:
  - [ ] Error classes (`src/lib/errors/*.test.ts`)
  - [ ] Logger utilities (`src/utils/*.test.ts`)
- [ ] Criar testes de integração:
  - [ ] Auth endpoints (`src/modules/auth/*.test.ts`)
  - [ ] User endpoints (`src/modules/user/*.test.ts`)
  - [ ] Protected routes
- [ ] Configurar Testcontainers para PostgreSQL
- [ ] Adicionar coverage mínimo (70%+)
- [ ] Configurar CI para rodar testes

#### Instalação:
```bash
npm install -D vitest @vitest/ui @faker-js/faker testcontainers supertest
npm install -D @types/supertest
```

#### Scripts package.json:
```json
{
  "test": "vitest run",
  "test:watch": "vitest",
  "test:ui": "vitest --ui",
  "test:coverage": "vitest run --coverage"
}
```

#### Referências:
- [Vitest Docs](https://vitest.dev/)
- [Fastify Testing](https://fastify.dev/docs/latest/Guides/Testing/)
- [Testcontainers](https://node.testcontainers.org/)

---

## 🟡 Prioridade MÉDIA

### 4. Service Layer
**Esforço:** Alto (8-12 horas)
**Impacto:** Médio
**Status:** ❌ Não Iniciado

#### Tarefas:
- [ ] Criar estrutura `src/services/`
- [ ] Implementar `UserService`:
  - [ ] `getUserById(id: string)`
  - [ ] `updateUserProfile(id, data)`
  - [ ] `deleteUser(id)`
- [ ] Implementar `AuthService` (se necessário além do better-auth)
- [ ] Refatorar controllers para usar services
- [ ] Mover lógica de negócio dos controllers para services

#### Estrutura:
```
src/services/
├── user.service.ts
├── auth.service.ts
└── index.ts
```

#### Benefícios:
- Separação de concerns
- Reutilização de lógica
- Facilita testes unitários
- Manutenibilidade

---

### 5. Repository Layer
**Esforço:** Alto (8-12 horas)
**Impacto:** Médio
**Status:** ❌ Não Iniciado

#### Tarefas:
- [ ] Criar estrutura `src/repositories/`
- [ ] Implementar `UserRepository`:
  - [ ] `findById(id)`
  - [ ] `findByEmail(email)`
  - [ ] `update(id, data)`
  - [ ] `delete(id)`
  - [ ] `create(data)`
- [ ] Usar Drizzle ORM para queries
- [ ] Implementar transações quando necessário
- [ ] Integrar repositories com services

#### Estrutura:
```
src/repositories/
├── user.repository.ts
├── base.repository.ts  (opcional)
└── index.ts
```

#### Benefícios:
- Abstração de acesso a dados
- Facilita mudança de ORM/DB
- Queries organizadas e reutilizáveis
- Testabilidade

---

### 6. Seed Script
**Esforço:** Médio (3-5 horas)
**Impacto:** Médio
**Status:** ❌ Não Iniciado (script existe em package.json mas arquivo não existe)

#### Tarefas:
- [ ] Criar `src/seed.ts`
- [ ] Implementar seeding de dados:
  - [ ] Usuários de teste
  - [ ] Roles/Permissions (se aplicável)
  - [ ] Dados de exemplo para desenvolvimento
- [ ] Usar `@faker-js/faker` para dados realistas
- [ ] Adicionar flag de ambiente para evitar seed em produção
- [ ] Documentar no README como executar

#### Implementação:
```typescript
// src/seed.ts
import { db } from './db/client';
import { users } from './db/schema/auth';
import { faker } from '@faker-js/faker';

async function seed() {
  // Clear existing data
  await db.delete(users);

  // Insert test users
  for (let i = 0; i < 10; i++) {
    await db.insert(users).values({
      email: faker.internet.email(),
      name: faker.person.fullName(),
      // ...
    });
  }
}

seed().catch(console.error);
```

#### Comando:
```bash
npm run db:seed
```

---

### 7. Health Checks Robustos
**Esforço:** Médio (3-4 horas)
**Impacto:** Médio
**Status:** ⚠️ Parcial (health check básico existe)

#### Tarefas:
- [ ] Criar `src/modules/health/health.controller.ts`
- [ ] Implementar `/healthz` (liveness probe):
  - [ ] Retorna 200 se app está rodando
  - [ ] Não verifica dependências
- [ ] Implementar `/ready` (readiness probe):
  - [ ] Verifica conexão com DB
  - [ ] Verifica serviços externos (se houver)
  - [ ] Retorna 503 se não estiver ready
- [ ] Adicionar métricas opcionais:
  - [ ] Uptime
  - [ ] Memória
  - [ ] Request count

#### Formato de Resposta:
```json
{
  "status": "healthy",
  "timestamp": "2025-11-13T...",
  "uptime": 12345,
  "checks": {
    "database": {
      "status": "up",
      "responseTime": 5
    }
  }
}
```

#### Referências:
- [Kubernetes Probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/)

---

## 🟢 Prioridade BAIXA

### 8. README Completo
**Esforço:** Baixo (2-3 horas)
**Impacto:** Baixo
**Status:** ❌ Vazio

#### Tarefas:
- [ ] Adicionar descrição do projeto
- [ ] Listar prerequisites (Node.js 24+, Docker, etc.)
- [ ] Documentar setup inicial:
  - [ ] Clone do repositório
  - [ ] Instalação de dependências
  - [ ] Configuração de variáveis de ambiente
  - [ ] Setup do banco de dados
- [ ] Documentar comandos:
  - [ ] `npm run dev` - desenvolvimento
  - [ ] `npm run build` - build
  - [ ] `npm start` - produção
  - [ ] `npm test` - testes
  - [ ] `npm run db:*` - comandos de DB
- [ ] Adicionar arquitetura do projeto
- [ ] Adicionar guia de contribuição
- [ ] Adicionar licença

#### Template:
```markdown
# Avocado HP API

## Descrição
API REST construída com Fastify, TypeScript, Drizzle ORM e PostgreSQL.

## Prerequisites
- Node.js >= 24.11.1
- Docker & Docker Compose
- npm >= 10.x

## Setup
...
```

---

### 9. Dependency Injection
**Esforço:** Médio (6-8 horas)
**Impacto:** Baixo
**Status:** ❌ Não Iniciado

#### Tarefas:
- [ ] Avaliar necessidade (pode não ser necessário para projeto pequeno)
- [ ] Escolher abordagem:
  - [ ] Fastify decorators (simples)
  - [ ] TSyringe ou InversifyJS (avançado)
- [ ] Implementar container de DI
- [ ] Refatorar services/repositories para usar DI
- [ ] Atualizar testes para usar mocks via DI

#### Nota:
Esta melhoria é opcional e depende do tamanho/complexidade do projeto. Para projetos pequenos/médios, Fastify decorators podem ser suficientes.

---

## ✅ Já Implementado

### Logging Estruturado
- ✅ Logger factory com configuração por ambiente
- ✅ HTTP request/response logging
- ✅ Redaction de dados sensíveis
- ✅ Custom serializers
- ✅ Request ID tracking
- ✅ Variável LOG_LEVEL configurável

### Error Handling Global
- ✅ Custom error classes hierarchy
- ✅ Global error handler plugin
- ✅ Zod validation integration
- ✅ Error responses estruturados
- ✅ Stack traces apenas em dev

### Infraestrutura Base
- ✅ TypeScript configurado
- ✅ Biome/Ultracite para code quality
- ✅ Docker Compose para PostgreSQL
- ✅ Better Auth integrado
- ✅ Environment variables com validação Zod
- ✅ Build otimizado (tsup)
- ✅ Git hooks (Husky + lint-staged)

### Documentação
- ✅ Swagger/OpenAPI em `/docs`
- ✅ `.env.example` com variáveis documentadas

---

## 🗓️ Roadmap Sugerido

### Sprint 1 - Segurança & Estabilidade (1 semana)
1. ✅ Logging estruturado
2. ✅ Error handling global
3. ⏳ Plugins de segurança (Helmet, Rate Limit, Compress)
4. ⏳ Graceful shutdown
5. ⏳ Health checks robustos

### Sprint 2 - Qualidade (1 semana)
6. ⏳ Setup de testes com Vitest
7. ⏳ Testes unitários e de integração
8. ⏳ Seed script
9. ⏳ README completo

### Sprint 3 - Arquitetura (2 semanas)
10. ⏳ Service layer
11. ⏳ Repository layer
12. ⏳ Refatoração de controllers
13. ⏳ (Opcional) Dependency Injection

---

## 📈 Métricas de Progresso

- **Total de Tarefas:** 45
- **Concluídas:** 15 (33%)
- **Em Progresso:** 0 (0%)
- **Pendentes:** 30 (67%)

### Por Prioridade:
- 🔴 Alta: 3/9 tarefas completas (33%)
- 🟡 Média: 4/12 tarefas completas (33%)
- 🟢 Baixa: 0/6 tarefas completas (0%)

---

## 💡 Como Usar Este Documento

1. **Para Planejamento:** Use as estimativas de esforço para planejar sprints
2. **Para Tracking:** Marque [x] nas tarefas concluídas
3. **Para Priorização:** Siga a ordem de prioridade recomendada
4. **Para Onboarding:** Novos desenvolvedores podem ver o que falta implementar

---

## 🤝 Contribuindo

Ao implementar uma melhoria:
1. Marque a tarefa como concluída `[x]`
2. Atualize a data de "Última atualização"
3. Mova da seção "Pendentes" para "Já Implementado" se aplicável
4. Atualize as métricas de progresso

---

**Criado por:** Claude Code
**Última revisão:** 2025-11-13
