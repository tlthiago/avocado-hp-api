# Avocado HP API

API REST construída com Fastify, TypeScript, Drizzle ORM e PostgreSQL.

## 🚀 Tecnologias

- **Fastify** - Framework web rápido e eficiente
- **TypeScript** - Type safety e melhor DX
- **Drizzle ORM** - ORM type-safe para PostgreSQL
- **Better Auth** - Sistema de autenticação
- **Zod** - Validação de schemas
- **Pino** - Logger estruturado de alta performance
- **Biome (via Ultracite)** - Linting e formatação

## 📋 Prerequisites

- Node.js >= 24.11.1
- Docker & Docker Compose
- npm >= 10.x

## ⚙️ Setup

1. Clone o repositório:
```bash
git clone <repository-url>
cd avocado-hp-api
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

4. Inicie o banco de dados:
```bash
npm run db:start
```

5. Execute as migrations:
```bash
npm run db:push
```

## 🏃 Executando

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
npm run build
npm start
```

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia servidor em modo desenvolvimento com hot reload
- `npm run build` - Compila o projeto para produção
- `npm start` - Inicia servidor em modo produção
- `npm run commit` - Cria commit com Commitizen (recomendado)
- `npm run lint` - Executa verificação de linting
- `npm run lint:fix` - Corrige problemas de linting automaticamente
- `npm run db:start` - Inicia banco de dados via Docker
- `npm run db:stop` - Para banco de dados
- `npm run db:push` - Aplica schema ao banco
- `npm run db:studio` - Abre Drizzle Studio
- `npm run db:seed` - Popula banco com dados de teste

## 🔒 Commits

Este projeto utiliza [Conventional Commits](https://www.conventionalcommits.org/) para padronização de mensagens de commit.

### Usando Commitizen (Recomendado)
```bash
npm run commit
```

Isso abrirá um CLI interativo que guiará você através do processo de criação de um commit padronizado.

### Tipos de Commit

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação (sem mudança de código)
- `refactor`: Refatoração
- `perf`: Melhoria de performance
- `test`: Testes
- `build`: Sistema de build
- `ci`: CI/CD
- `chore`: Tarefas gerais (configs, etc.)
- `revert`: Reverter commit

### Exemplo de Commit
```
feat(auth): add password reset functionality

Implementa endpoint de reset de senha com email verification
```

## 🏗️ Estrutura do Projeto

```
src/
├── config/          # Configurações (env, logger)
├── db/              # Schema e client Drizzle
├── lib/             # Bibliotecas e utilities
├── modules/         # Módulos da aplicação (auth, user)
├── plugins/         # Plugins Fastify
├── types/           # Tipos TypeScript
├── utils/           # Utilitários
├── app.ts           # Setup do Fastify
└── index.ts         # Entry point
```

## 📚 Documentação da API

A documentação Swagger está disponível em:
```
http://localhost:3000/docs
```

## 🔍 Melhorias Pendentes

Veja o arquivo [IMPROVEMENTS.md](IMPROVEMENTS.md) para lista completa de melhorias planejadas.

## 📄 Licença

MIT
