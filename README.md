# qa-engineer-challenge

> Projeto de automação de testes **End-to-End (E2E)** desenvolvido como resposta à Avaliação Técnica de QA Engineer.  
> Stack: **Cypress 13 + Cucumber (Gherkin) + GitLab CI/CD**  
> Aplicação alvo: [SauceDemo](https://www.saucedemo.com) — e-commerce de referência para automação.

---

## Índice

1. [Descrição do Projeto](#descrição-do-projeto)
2. [Arquitetura e Estrutura de Pastas](#arquitetura-e-estrutura-de-pastas)
3. [Versões das Ferramentas](#versões-das-ferramentas)
4. [Instalação de Dependências](#instalação-de-dependências)
5. [Execução dos Testes](#execução-dos-testes)
6. [Geração de Relatórios](#geração-de-relatórios)
7. [Pipeline CI/CD (GitLab)](#pipeline-cicd-gitlab)
8. [Cenários Cobertos](#cenários-cobertos)
9. [Boas Práticas Aplicadas](#boas-práticas-aplicadas)

---

## Descrição do Projeto

Este projeto implementa testes automatizados de ponta a ponta cobrindo:

| Parte | Tarefa                          | Descrição                                               |
|-------|---------------------------------|---------------------------------------------------------|
| 1     | Login e Navegação Estruturada   | Fluxo de autenticação com cenários positivos e negativos|
| 1     | Fluxo Completo de Checkout      | Adição ao carrinho, preenchimento e finalização         |
| 2     | Pipeline CI/CD                  | Arquivo `.gitlab-ci.yml` com jobs paralelos e relatório |

---

## Arquitetura e Estrutura de Pastas

```
qa-engineer-challenge/
│
├── cypress/
│   ├── e2e/
│   │   └── features/
│   │       ├── login/
│   │       │   ├── login.feature        # Cenários Gherkin – Login
│   │       │   └── login.steps.js       # Step definitions – Login
│   │       └── checkout/
│   │           ├── checkout.feature     # Cenários Gherkin – Checkout
│   │           └── checkout.steps.js    # Step definitions – Checkout
│   │
│   ├── support/
│   │   ├── pages/
│   │   │   ├── LoginPage.js             # Page Object – Página de login
│   │   │   ├── InventoryPage.js         # Page Object – Listagem de produtos
│   │   │   ├── CartPage.js              # Page Object – Carrinho
│   │   │   └── CheckoutPage.js          # Page Object – Checkout (3 etapas)
│   │   ├── commands.js                  # Comandos customizados do Cypress
│   │   └── e2e.js                       # Entry point do support (hooks globais)
│   │
│   ├── fixtures/
│   │   └── testData.json                # Dados de teste centralizados
│   │
│   ├── screenshots/                     # Gerado automaticamente em falhas
│   └── videos/                          # Gravações das execuções
│
├── reports/                             # Relatórios HTML/JSON (mochawesome)
│
├── cypress.config.js                    # Configuração central do Cypress
├── package.json                         # Dependências e scripts NPM
├── .gitlab-ci.yml                       # Pipeline CI/CD
├── .gitignore
└── README.md
```

### Padrões Adotados

- **Page Object Pattern (PoP):** cada página da aplicação tem sua própria classe com seletores e ações encapsulados.
- **Gherkin semântico:** steps escritos em Português, no formato *Dado / Quando / Então*.
- **Step definitions colocados junto à feature:** facilita manutenção e descoberta.
- **Fixtures centralizadas:** dados de teste em `testData.json`, sem hard-code nos steps.
- **Seletores estáveis:** uso exclusivo de `data-test` attributes (resistentes a refatorações de CSS/layout).

---

## Versões das Ferramentas

| Ferramenta                                | Versão      |
|-------------------------------------------|-------------|
| Node.js                                   | >= 18.x     |
| npm                                       | >= 9.x      |
| Cypress                                   | ^13.6.0     |
| @badeball/cypress-cucumber-preprocessor   | ^20.0.0     |
| @bahmutov/cypress-esbuild-preprocessor    | ^2.2.0      |
| esbuild                                   | ^0.20.0     |
| cypress-mochawesome-reporter              | ^3.8.0      |
| mochawesome-merge                         | ^4.3.0      |

---

## Instalação de Dependências

### Pré-requisitos

- Node.js >= 18 instalado ([download](https://nodejs.org))
- npm >= 9 (incluso com Node.js)
- Google Chrome instalado (para execução headed)

### Passos

```bash
# 1. Clone o repositório
git clone https://gitlab.com/<seu-usuario>/qa-engineer-challenge.git
cd qa-engineer-challenge

# 2. Instale as dependências
npm ci

# 3. Verifique a instalação do Cypress
npx cypress verify
```

---

## Execução dos Testes

### Modo Interativo (Cypress App)

Abre a interface visual do Cypress para executar e depurar testes:

```bash
npm run cy:open
```

### Modo Headless (CI/CD)

Executa todos os testes em background:

```bash
npm run cy:run
```

### Execução por Suíte

```bash
# Apenas testes de Login
npm run cy:run:login

# Apenas testes de Checkout
npm run cy:run:checkout
```

### Execução com Browser Visível

```bash
npm run cy:run:headed
```

---

## Geração de Relatórios

O relatório é gerado automaticamente ao final de cada execução headless.  
Para gerar manualmente após uma run:

```bash
# Mescla os JSONs individuais em um único arquivo
npm run report:merge

# Gera o HTML a partir do JSON consolidado
npm run report:generate
```

### Pipeline completa (testes + relatório)

```bash
npm run report:full
```

O relatório HTML ficará disponível em `reports/report.html`.

> **Evidências:** screenshots de falhas são salvas automaticamente em `cypress/screenshots/`.  
> Vídeos de todas as execuções ficam em `cypress/videos/`.

---

## Pipeline CI/CD (GitLab)

O arquivo `.gitlab-ci.yml` define **4 estágios**:

| Estágio   | Job(s)                           | Trigger                          |
|-----------|----------------------------------|----------------------------------|
| `install` | `install:dependencies`           | Todo push / MR / schedule        |
| `test`    | `test:login`, `test:checkout`    | Push e MRs em qualquer branch    |
| `test`    | `test:full`                      | Push na `main` / schedules       |
| `report`  | `report:generate`                | Após os jobs de test             |
| `deploy`  | `pages`                          | Push na `main` (GitLab Pages)    |

### Destaques da configuração

- **Cache de dependências** via `node_modules` + `.cache/Cypress` — evita download do binário a cada run.
- **Jobs paralelos** para login e checkout — reduz tempo total de execução.
- **Artefatos** com screenshots, vídeos e relatórios HTML preservados por 7–30 dias.
- **Retry automático** (2×) em modo CI para mitigar flakiness.
- **GitLab Pages** publica o relatório HTML acessível via URL do projeto.

---

## Cenários Cobertos

### Parte 1 – Tarefa 1: Login e Navegação

| # | Cenário                                     | Tipo     |
|---|---------------------------------------------|----------|
| 1 | Login com credenciais válidas               | Positivo |
| 2 | Login e navegação ao catálogo de produtos   | Positivo |
| 3 | Login com senha incorreta                   | Negativo |
| 4 | Login com usuário inexistente               | Negativo |
| 5 | Login com campos obrigatórios em branco     | Negativo |
| 6 | Login com email em formato inválido         | Negativo |

### Parte 1 – Tarefa 2: Checkout

| # | Cenário                                          | Tipo     |
|---|--------------------------------------------------|----------|
| 1 | Compra completa com dados válidos                | Positivo |
| 2 | Compra com cartão de crédito válido              | Positivo |
| 3 | Checkout sem primeiro nome                       | Negativo |
| 4 | Checkout sem sobrenome                           | Negativo |
| 5 | Checkout sem CEP                                 | Negativo |
| 6 | Checkout com carrinho vazio                      | Negativo |

---

## Boas Práticas Aplicadas

- ✅ **Page Object Pattern** — separação entre lógica de teste e lógica de página.
- ✅ **Seletores `data-test`** — imunes a mudanças de estilo e layout.
- ✅ **Gherkin semântico** — linguagem de negócio, legível por não-técnicos.
- ✅ **Isolamento de testes** — `cy.clearCookies()` + `cy.clearLocalStorage()` antes de cada spec.
- ✅ **`cy.session()`** — reutiliza estado de login sem repetir o fluxo a cada teste.
- ✅ **Fixtures centralizadas** — dados de teste em um único local.
- ✅ **Retries no CI** — 2 tentativas antes de marcar como falha.
- ✅ **Relatório com evidências** — screenshots automáticos em falhas + vídeos de todas as runs.
- ✅ **Pipeline modular** — jobs separados por suíte + job full na branch main.

---

*Avaliação Técnica – QA Engineer | 2026*
