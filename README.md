# 🎫 Legacy Backoffice

![Node.js](https://img.shields.io/badge/Node.js-16.x-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![React](https://img.shields.io/badge/React-16.14-blue)
![PNPM](https://img.shields.io/badge/PNPM-8.x-orange)

## 📋 Sumário

- [Sobre o Projeto](#-sobre-o-projeto)
- [Git Flow](#-git-flow)
- [Instalação](#-instalação)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Scripts](#-scripts)
- [Contribuição](#-contribuição)
- [Licença](#-licença)

## 🎯 Sobre o Projeto

O Legacy Backoffice é uma aplicação frontend desenvolvida com React e TypeScript para gerenciar operações administrativas. O sistema oferece uma interface robusta e moderna para gerenciamento de tickets e operações relacionadas, integrando-se com diversos serviços e garantindo uma experiência fluida para os usuários.

A arquitetura do projeto foi pensada para escalabilidade e manutenibilidade, utilizando TypeScript para garantir tipagem forte e melhor desenvolvimento. O sistema implementa autenticação segura, internacionalização (i18n), e integração com diversos serviços externos.

## 🌳 Git Flow

### Estrutura de Branches

```
main      # Branch principal, código em produção
  │
  ├── staging  # Branch de homologação
  │     │
  │     ├── develop  # Branch de desenvolvimento
  │       │
  │       ├── feature/*  # Novas funcionalidades
  │       ├── bugfix/*   # Correções de bugs
  │       └── hotfix/*   # Correções urgentes
  │
  └── hotfix/*  # Correções urgentes em produção
```

### Fluxo de Trabalho

1. Novas features são criadas a partir da `staging`
2. Após desenvolvimento, o código é enviado para `develop` para validações
3. Features aprovadas são enviadas para `staging` para homologação
4. Após homologação, o código é enviado para `main` (produção)
5. Hotfixes podem ser criados diretamente da `main` em caso de urgência

### Regras de Merge

- Feature branches → develop (após code review)
- Feature branches → staging (após validação)
- Staging → main (após homologação)
- Hotfix → main (após validação)
- Hotfix → staging (após merge em main)
- Hotfix → develop (após merge em staging)

## 🚀 Instalação

### Pré-requisitos

- Node.js 16.x
- PNPM 8.x

### Passos para Instalação

1. Clone o repositório:
```bash
git clone https://gitlab.com/superticket/legacy-backoffice.git
cd legacy-backoffice
```

2. Instale as dependências:
```bash
pnpm install
```

3. Inicie o servidor de desenvolvimento:
```bash
pnpm start
```

## ⚙️ Variáveis de Ambiente

| Variável | Descrição | Obrigatório | Padrão |
|----------|-----------|-------------|---------|
| `REACT_APP_API_URL` | URL da API | Sim | - |
| `REACT_APP_ENV` | Ambiente de execução | Sim | `development` |
| `REACT_APP_I18N_DEBUG` | Debug do i18n | Não | `false` |

## 📜 Scripts

### Desenvolvimento
```bash
pnpm start          # Inicia o servidor em modo desenvolvimento
pnpm build          # Compila o projeto para produção
pnpm test           # Executa os testes
```

### Qualidade de Código
```bash
pnpm eslint         # Executa o ESLint
pnpm eslint:fix     # Corrige problemas do ESLint
pnpm prettier       # Executa o Prettier
pnpm prettier:fix   # Formata o código com Prettier
```

## 🤝 Contribuição

1. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
2. Faça commit das suas alterações (`git commit -m 'feat: adiciona nova feature'`)
3. Faça push para a branch (`git push origin feature/nova-feature`)
4. Abra um Pull Request

### Padrões de Commit

- `feat`: nova funcionalidade
- `fix`: correção de bug
- `docs`: alterações na documentação
- `style`: formatação de código
- `refactor`: refatoração de código
- `test`: adição/modificação de testes
- `chore`: atualização de dependências

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
