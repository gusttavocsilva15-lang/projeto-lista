# ✅ Taskly — Lista de Tarefas com Estilo e Foco

> Aplicação web moderna para gerenciamento de tarefas com autenticação de usuários, construída com React, TypeScript e Supabase.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

---

## 📋 Sobre o Projeto

O **Taskly** é uma aplicação de lista de tarefas completa com:

- 🔐 **Autenticação** — Login e cadastro de usuários via Supabase Auth
- 📝 **CRUD completo** — Criar, visualizar, editar e deletar tarefas
- ☁️ **Persistência em nuvem** — Dados salvos no banco PostgreSQL do Supabase
- 🎨 **UI moderna** — Interface animada com Framer Motion e Tailwind CSS
- 📱 **Responsivo** — Funciona em desktop e mobile

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia |
|---|---|
| Framework | React 19 + TypeScript |
| Bundler | Vite 8 |
| Estilização | Tailwind CSS 4 + Framer Motion |
| Backend / Auth | Supabase |
| Ícones | Lucide React |
| Linting | Oxlint |

---

## 🚀 Como Rodar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org) v18 ou superior
- Uma conta no [Supabase](https://supabase.com) (gratuita)

### 1. Clone o repositório

```bash
git clone https://github.com/gusttavocsilva15-lang/projeto-lista.git
cd projeto-lista
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env.local

# Edite .env.local com seus valores do Supabase
```

Abra `.env.local` e preencha com suas credenciais:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua_anon_key_aqui
```

> 💡 Encontre esses valores em **Supabase → Settings → API**

### 4. Configure o banco de dados

Execute o script SQL disponível em [`supabase_schema.sql`](./supabase_schema.sql) no **SQL Editor** do seu projeto Supabase.

### 5. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173) 🎉

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run preview` | Pré-visualiza o build de produção |
| `npm run lint` | Executa o linter (Oxlint) |

---

## 📁 Estrutura do Projeto

```
src/
├── components/      # Componentes reutilizáveis
├── views/           # Páginas/telas da aplicação
├── services/        # Integração com o Supabase
├── lib/             # Configuração do cliente Supabase
├── types/           # Tipos TypeScript
├── App.tsx          # Componente raiz
└── main.tsx         # Entry point
```

---

## 🔒 Variáveis de Ambiente

| Variável | Descrição |
|---|---|
| `VITE_SUPABASE_URL` | URL do seu projeto Supabase |
| `VITE_SUPABASE_ANON_KEY` | Chave pública (anon) do Supabase |

> ⚠️ **Nunca commite o arquivo `.env.local`** no repositório!

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<p align="center">Taskly © 2026 — Organização com Estilo e Foco · Powered by Supabase ⚡</p>
