# 🏋️ Gym Landing Page

Landing page moderna para academia, desenvolvida **100% Frontend** com **React**, **TypeScript** e **Tailwind CSS v4**, seguindo boas práticas de arquitetura, design system e responsividade.

---

## ✨ Visão Geral

Este projeto tem como objetivo apresentar uma academia de forma clara, moderna e orientada à conversão, destacando:

* Proposta de valor forte (Hero)
* Diferenciais da academia
* Planos (mensal, anual e aula experimental)
* CTA final estratégico

O layout utiliza **fundo preto** com **destaques em laranja**, transmitindo força, energia e performance.

---

## 🛠️ Tecnologias Utilizadas

* **React** — Biblioteca para construção da interface
* **TypeScript** — Tipagem estática para maior segurança e escalabilidade
* **Vite** — Bundler rápido e moderno
* **Tailwind CSS v4** — Estilização utilitária com uso de `@theme`

---

## 🎨 Design System

O projeto utiliza o novo sistema de temas do Tailwind v4 (`@theme`) para padronização de cores e fontes.

### Cores principais

* **Background:** Preto
* **Texto principal:** Branco
* **Destaque / CTA:** Laranja

### Tipografia

* **Texto base:** Inter
* **Títulos:** Poppins

---

## 📁 Estrutura de Pastas

```bash
src/
├─ components/
│  ├─ ui/
│  │  ├─ Button.tsx
│  │  ├─ FeatureCard.tsx
│  │  └─ PricingCard.tsx
│  └─ layout/
│     └─ Footer.tsx
│
├─ sections/
│  ├─ Hero.tsx
│  ├─ Benefits.tsx
│  ├─ Pricing.tsx
│  └─ FinalCTA.tsx
│
├─ styles/
│  └─ global.css
│
├─ App.tsx
├─ main.tsx
```

---

## 🚀 Como Rodar o Projeto Localmente

### Pré-requisitos

* Node.js (versão LTS recomendada)
* npm ou yarn

### Passos

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Acesse a pasta do projeto
cd gym-landing-page

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:5173
```

---

## 📱 Responsividade

A landing page é totalmente responsiva, adaptando-se a:

* Smartphones
* Tablets
* Telas grandes (desktop)

Utilizando breakpoints nativos do Tailwind (`sm`, `md`, `lg`).

---

## ♿ Acessibilidade

* Estados de foco visíveis em botões
* Estrutura semântica
* Contraste adequado entre fundo e texto

---

## 📌 Próximas Melhorias (Roadmap)

* Integração com WhatsApp no CTA
* Animações sutis com Framer Motion

---

## 👨‍💻 Autor

Desenvolvido por **Brenno Henrique do Nascimento**
Frontend Developer | React | TypeScript

---

## 📄 Licença

Este projeto é de uso livre para fins educacionais e portfólio.

