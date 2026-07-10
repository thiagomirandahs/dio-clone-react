# 💙 DIO Clone — Tela de Login e Cadastro (React)

> Clone das telas de **login e cadastro** da plataforma da DIO, feito em **React** com
> **styled-components**, **Hooks** e **formulários** (react-hook-form). Desafio do módulo de
> React da **DIO** — "crie uma tela de cadastro para a plataforma".

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![styled-components](https://img.shields.io/badge/styled--components-6-DB7093?logo=styledcomponents&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-6-CA4245?logo=reactrouter&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React%20Hook%20Form-7-EC5990?logo=reacthookform&logoColor=white)
![Licença](https://img.shields.io/badge/licença-MIT-green)

---

## 🎯 Sobre o desafio

Após aprender **React CLI**, **estilização com styled-components**, **Hooks** e **formulários**,
o desafio é replicar (e evoluir) o projeto do Expert, criando a **tela de cadastro** do
"DIO Clone". Aqui implementei **login + cadastro + uma tela de boas-vindas**, com navegação
entre elas, validação de formulário e componentes reutilizáveis.

> 🔗 Referências do desafio: [repositório-base](https://github.com/digitalinnovationone/trilha-react-desafio-3)
> · [layout no Figma](https://www.figma.com/file/fvjQQNtqaUdpuNixvCZVav/DIO-CLONE)

---

## 🖼️ Telas

| Rota | Tela | O que faz |
|------|------|-----------|
| `/login` | **Login** | Banner + card com e-mail e senha, validados |
| `/cadastro` | **Cadastro** | Banner + card com nome, e-mail e senha, validados |
| `/home` | **Feed / Home** | Saudação + **grade de cards** + **busca funcional** que filtra os cards em tempo real |
| `/conteudo/:id` | **Detalhe** | Página do conteúdo lida por **route param** (`useParams`): sobre, tópicos e CTA |

> 💡 **Dica:** depois de rodar (`npm start`), tire prints das telas e salve em uma pasta
> `screenshots/` — depois é só referenciá-los aqui para deixar o README ainda mais completo.

Layout fiel ao estilo da DIO: **tema escuro**, **layout dividido** (texto de boas-vindas à
esquerda, formulário em card à direita) e **gradiente** roxo→azul na identidade. Responsivo:
em telas pequenas, o banner some e o formulário ocupa o centro.

---

## 🛠️ Tecnologias

- **React 18** (Create React App)
- **styled-components 6** — estilização com CSS-in-JS e tema central (`ThemeProvider`)
- **react-router-dom 6** — navegação entre as telas (SPA)
- **react-hook-form 7** — formulários performáticos com validação
- **react-icons** — ícones nos campos

---

## ✨ Funcionalidades

- ✅ **Login** e **Cadastro** com **validação** (campos obrigatórios, e-mail válido, senha ≥ 6).
- ✅ **Feed/Home**: grade de cards gerada de uma lista (`.map`), com **busca funcional** que filtra em tempo real.
- ✅ **Busca com Context API**: o termo digitado no `Header` é compartilhado com o feed **sem prop drilling**.
- ✅ **Página de detalhe** (`/conteudo/:id`): **cards clicáveis** levam ao conteúdo, lido por **route param**.
- ✅ **Mensagens de erro** por campo, **estado vazio** na busca e **"não encontrado"** para id inválido.
- ✅ **Navegação SPA** com `react-router-dom` (sem recarregar a página).
- ✅ **Componentes reutilizáveis** (`Input`, `Button`, `Header`, `Card`) + **custom hook** (`useBusca`).
- ✅ **Tema central** com styled-components, **responsivo** e com **acessibilidade** (`aria-label`, teclado nos cards).

---

## 🚀 Como rodar

**Pré-requisito:** Node.js 16+ instalado.

```bash
# 1. Clone o repositório
git clone https://github.com/thiagomirandahs/dio-clone-react.git
cd dio-clone-react

# 2. Instale as dependências
npm install

# 3. Rode em modo de desenvolvimento
npm start
```

O app abre em **http://localhost:3000** (começa na tela de login).
Use qualquer e-mail válido e senha com 6+ caracteres para testar.

---

## 🗂️ Estrutura do projeto

```
dio-clone-react/
├── public/
│   └── index.html
├── src/
│   ├── components/            # componentes reutilizáveis (index.js + styles.js)
│   │   ├── Header/            # adaptável à rota; busca ligada ao Context
│   │   ├── Input/             # usa forwardRef p/ integrar com react-hook-form
│   │   ├── Button/
│   │   └── Card/              # card de conteúdo (clicável)
│   ├── contexts/
│   │   └── BuscaContext.js    # Context API + custom hook (useBusca)
│   ├── pages/                 # telas
│   │   ├── Login/
│   │   ├── Cadastro/
│   │   ├── Home/              # feed com grade de cards + busca
│   │   └── Conteudo/          # detalhe do conteúdo (/conteudo/:id)
│   ├── services/
│   │   └── conteudos.js       # dados mock do feed
│   ├── styles/
│   │   ├── global.js          # createGlobalStyle (reset + base)
│   │   └── theme.js           # cores e gradiente da marca
│   ├── App.js                 # ThemeProvider + Router + GlobalStyle
│   ├── routes.js              # rotas da aplicação
│   └── index.js               # ponto de entrada
└── package.json
```

---

## 🧠 Conceitos do módulo aplicados

| Conceito | Onde aparece |
|----------|--------------|
| **React CLI** | Projeto Create React App, scripts `start`/`build` |
| **styled-components** | Todos os `styles.js`, `ThemeProvider`, `createGlobalStyle`, props transientes (`$hasError`) |
| **Hooks** | `useForm`, `useState`, `useNavigate`, `useLocation`, `useParams`, `useContext` |
| **Context API** | `BuscaContext` compartilha a busca entre Header e feed (custom hook `useBusca`) |
| **Formulários** | `react-hook-form` com `register` + validação + `handleSubmit` |
| **Componentização** | `Input`/`Button`/`Header`/`Card` reutilizados + custom hook `useBusca` |

---

## 📌 Próximos passos

- [ ] Integrar com uma API real de cadastro/login (o repo-base usa `json-server` + `db.json`).
- [ ] Adicionar confirmação de senha e medidor de força.
- [ ] Persistir sessão (token) e proteger a rota `/home`.
- [ ] Testes com React Testing Library.

---

## 📄 Licença e autoria

Distribuído sob a **Licença MIT** — veja [LICENSE](LICENSE).

**Autor:** Thiago Miranda · [GitHub](https://github.com/thiagomirandahs) · feito com 💙 para a [DIO](https://www.dio.me)
