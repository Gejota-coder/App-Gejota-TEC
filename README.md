# GejotaTec — Plataforma de Cursos

Plataforma de cursos online com Next.js 14, Firebase Auth e geração de conteúdo via Claude API.

## 🚀 Setup em 5 passos

### 1. Clone o repositório
```bash
git clone https://github.com/Gejota-coder/gejotatec-cursos.git
cd gejotatec-cursos
npm install
```

### 2. Configure o Firebase
1. Acesse [firebase.google.com](https://firebase.google.com)
2. Crie um novo projeto
3. Adicione um app Web
4. Ative Authentication → Email/Password e Google
5. Copie as credenciais

### 3. Crie o .env.local
```bash
cp .env.local.example .env.local
# Edite com suas credenciais do Firebase
```

### 4. Rode localmente
```bash
npm run dev
# Acesse: http://localhost:3000
```

### 5. Deploy no Vercel
```bash
npx vercel --prod
# Adicione as variáveis de ambiente no dashboard do Vercel
```

## 📁 Estrutura

```
app/
  cursos/       → Marketplace de cursos
  curso/[id]/   → Página de detalhes do curso
  aula/[id]/    → Aula com conteúdo gerado por IA
  login/        → Autenticação Firebase
  dashboard/    → Área do aluno
  criar/        → Gerar curso com IA
components/
  layout/       → Navbar
  course/       → CourseCard, CartDrawer
  ui/           → Countdown, SocialProof
lib/
  firebase.ts   → Config e helpers Auth
  auth-context  → Contexto de autenticação
  courses.ts    → Dados dos cursos
  progress.ts   → Progresso, carrinho, compras
```

## 🤖 Como a IA funciona

- **Aulas**: A Claude API gera conteúdo HTML completo, exercícios e resumo para cada aula
- **Criar curso**: Usuário digita o tema → IA gera estrutura completa (módulos, aulas, objetivos)
- Cache em `sessionStorage` para evitar chamadas repetidas

## 🔐 Firebase Auth

- Email/senha
- Login com Google
- Proteção de rotas (dashboard, aulas)
- Persistência de sessão automática
