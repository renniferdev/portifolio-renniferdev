<div align="center">

<img src="./frontend/public/img/rennifer.jpg" alt="Rennifer Teixeira" width="160">

# Rennifer Teixeira

**Desenvolvedor Full Stack**

[Site](https://portifolio-renniferdev.vercel.app) · [LinkedIn](https://www.linkedin.com/in/rennifer-amilton-teixeira-08983219a/) · [GitHub](https://github.com/renniferdev) · [E-mail](mailto:rennifer10@gmail.com) · [Google Play](https://play.google.com/store/apps/details?id=com.allcanci.Allcanci)

</div>

---

## Sobre mim

Desenvolvedor Full Stack com experiência em soluções completas: interfaces, APIs, bancos de dados, integrações e publicação de aplicações. Trabalho com JavaScript, TypeScript, React, React Native, Next.js e Node.js, integrando bancos relacionais e não relacionais, APIs REST e serviços em nuvem (AWS). Baseado em Betim - MG.

### Formação

- **Tecnólogo em Análise e Desenvolvimento de Sistemas**, Instituto Estácio de Sá (jan/2023 – jul/2025), concluído
- **Pós-Graduação em Engenharia de Software**, Instituto Estácio de Sá (jan/2026 – dez/2026), em andamento

---

## Stack técnica

| Categoria | Tecnologias |
| --- | --- |
| Linguagens | JavaScript, TypeScript, Python, HTML5, CSS3 |
| Front-end | React.js, Next.js, React Native, Tailwind CSS, SASS |
| Back-end | Node.js, Express, REST APIs |
| Banco de dados | PostgreSQL, MySQL, DynamoDB, Prisma ORM |
| DevOps & Cloud | AWS, Docker, Vercel, Git, GitHub |
| Ferramentas & Integrações | Bling, Bitrix24 |

---

## Projetos em destaque

### Mapa Comercial e Inteligência Geográfica

Mapa web e mobile integrado ao Bitrix24 para visualizar clientes, escolas, prefeituras, empresas e oportunidades comerciais. Tem filtros por responsável e etapa do funil, criação de rotas comerciais e carregamento otimizado por área visível (bounding box), com paginação, cache e carregamento sob demanda.

**Tecnologias:** React, React Native, Node.js, Bitrix24, Mapas

<img src="./frontend/public/img/mapa/1.jpeg" alt="Mapa Comercial com filtros por responsável e etapa do funil" width="700">

### Simulador de Orçamentos e Automação de Documentos

Sistema de PDV e simulação de propostas para feiras, eventos e operações comerciais. Formulários com cálculos automáticos e regras de negócio, e automação em Python para gerar e preencher contratos, propostas e documentos corporativos.

**Tecnologias:** React, Python, Automação, PDV

<img src="./frontend/public/img/simulador/1.png" alt="Tela do Simulador de Orçamentos" width="700">

### Allcanci — Gestão Escolar

Aplicativo mobile para gestão escolar, com monitoramento em tempo real de equipamentos e relatórios de consumo e desempenho. Publicado na [Google Play](https://play.google.com/store/apps/details?id=com.allcanci.Allcanci).

**Tecnologias:** React Native, TypeScript, Tailwind CSS, AWS

<img src="./frontend/public/img/allcanci.PNG" alt="Tela de login do aplicativo Allcanci" width="320">

---

## Sobre este portfólio

### Funcionalidades

- Página única com seções: início, sobre mim, stack técnica, projetos e contato
- Tema claro e escuro
- Visualização do currículo em modal, com download do PDF
- Projetos com galeria de imagens e estudo de caso (problema, solução, funcionalidades e resultado)
- Formulário de contato que envia e-mail pelo backend (Nodemailer + Gmail)

### Tecnologias

- **Frontend:** React 18 (Create React App), styled-components, Swiper, Typed.js, http-proxy-middleware
- **Backend:** Node.js, Express, Nodemailer, CORS, dotenv
- **Deploy:** Vercel (frontend e backend)

### Estrutura de pastas

```
.
├── backend/
│   ├── api/            # funções serverless (health, send-email, debug)
│   ├── index.js        # app Express exportado para a Vercel
│   ├── server.js       # servidor local (app.listen na porta 5000)
│   └── .env.example
├── frontend/
│   ├── public/         # index.html, imagens e currículo em PDF
│   └── src/
│       ├── components/ # Header, Home, About, Skills, Portfolio, Contact...
│       ├── App.js
│       └── setupProxy.js
└── vercel.json
```

---

## Como rodar localmente

Requisitos: Node.js e npm.

### Backend (porta 5000)

```bash
cd backend
npm install
cp .env.example .env   # preencha os valores
node server.js
```

Variáveis usadas pelo backend (`backend/.env`):

| Variável | Descrição |
| --- | --- |
| `PORT` | Porta do servidor (padrão: 5000) |
| `GMAIL_USER` | Conta Gmail usada para enviar o e-mail |
| `GMAIL_PASSWORD` | Senha de app do Gmail |
| `GMAIL_FROM_NAME` | Nome do remetente (opcional) |
| `GMAIL_RECIPIENT_EMAIL` | E-mail que recebe as mensagens (opcional) |

> Use `node server.js`: o `npm start` executa `index.js`, que não inicia o servidor local.

### Frontend (porta 3000)

```bash
cd frontend
npm install
npm start
```

Variável usada pelo frontend (`frontend/.env.local`):

| Variável | Descrição |
| --- | --- |
| `REACT_APP_API_URL` | URL do backend. Sem ela, o formulário usa a API em produção. Para o backend local, use `http://localhost:5000` |

Build de produção: `npm run build` dentro de `frontend/`.

---

## Contato

- **E-mail:** [rennifer10@gmail.com](mailto:rennifer10@gmail.com)
- **LinkedIn:** [rennifer-amilton-teixeira](https://www.linkedin.com/in/rennifer-amilton-teixeira-08983219a/)
- **GitHub:** [renniferdev](https://github.com/renniferdev)
- **Site:** [portifolio-renniferdev.vercel.app](https://portifolio-renniferdev.vercel.app)
