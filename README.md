<div align="center">

# 📐 MatemáticaFácil

### Plataforma de aulas interativas de matemática para o Ensino Fundamental

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br/>

> Site educacional com aulas de matemática, exercícios interativos e feedback em tempo real — sem cadastro, sem login, sem complicação.

<br/>

![Demo da home com cards de aulas](https://placehold.co/900x480/4361ee/ffffff?text=MatemáticaFácil+—+Home)

</div>

---

## ✨ Funcionalidades

| Recurso | Descrição |
|---|---|
| 📚 **6 aulas completas** | Adição/Subtração, Multiplicação/Divisão, Frações, Porcentagem, Geometria e Equações |
| ✏️ **3 tipos de exercício** | Múltipla escolha, Verdadeiro ou Falso e Resposta numérica |
| ✅ **Feedback imediato** | O aluno sabe na hora se acertou ou errou |
| 💡 **Sistema de dicas** | Após 2 tentativas erradas, uma dica é exibida automaticamente |
| 🏆 **Placar ao final** | Pontuação exibida ao concluir todos os exercícios da aula |
| 📱 **Totalmente responsivo** | Funciona de 375 px (celular) até 1440 px (desktop) |
| 🔒 **Gabaritos protegidos** | Respostas ficam apenas no backend — nunca no código do frontend |
| 🚫 **Sem cadastro** | Nenhum dado pessoal é coletado ou armazenado |

---

## 🖥️ Prévia das telas

<div align="center">

| Home | Aula — Teoria & Exemplos |
|:---:|:---:|
| ![Home](https://placehold.co/420x280/4361ee/ffffff?text=Home+—+Lista+de+Aulas) | ![Aula](https://placehold.co/420x280/7b2ff7/ffffff?text=Aula+—+Teoria+%26+Exemplos) |

| Exercício com feedback | Placar final |
|:---:|:---:|
| ![Exercício](https://placehold.co/420x280/2dc653/ffffff?text=Exercício+—+Feedback) | ![Placar](https://placehold.co/420x280/f72585/ffffff?text=Placar+Final) |

</div>

---

## 🏗️ Arquitetura

```
📦 matematica-facil/
├── 📁 frontend/               # Interface do usuário (HTML + CSS + JS puro)
│   ├── index.html             # Página Home
│   ├── aula.html              # Template de aula
│   └── assets/
│       ├── css/style.css      # Estilos globais e responsividade
│       └── js/
│           ├── main.js        # Carrega lista de aulas na home
│           └── aula.js        # Lógica dos exercícios e validação
│
└── 📁 backend/                # API REST (Node.js + Express)
    ├── server.js              # Ponto de entrada do servidor
    ├── routes/
    │   └── exercicios.js      # Rotas: /api/aulas e /api/verificar
    └── data/
        └── exercicios.json    # Gabaritos e conteúdo das aulas
```

**Fluxo de uma resposta:**

```
Aluno clica "Verificar"
        │
        ▼
frontend/aula.js  ──POST /api/verificar──►  backend/routes/exercicios.js
                                                    │
                                            Compara com gabarito
                                            (exercicios.json)
                                                    │
        ◄──── { correto, mensagem, dica } ─────────┘
        │
Exibe feedback na tela
```

---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org) **v18 ou superior**
- npm (incluso com o Node.js)
- Navegador moderno: Chrome, Firefox ou Safari

---

## 🚀 Instalação e execução local

### 1. Clone o repositório

```bash
git clone https://github.com/EricWARodrigues/aula_de_matematica_simples.git
cd matematica-facil
```

### 2. Instale as dependências do backend

```bash
cd backend
npm install
```

### 3. Inicie o servidor backend

```bash
npm start
```

O servidor estará disponível em **http://localhost:3001**

> Para desenvolvimento com hot-reload: `npm run dev` (requer nodemon, já incluído nas devDependencies)

### 4. Abra o frontend

Abra o arquivo `frontend/index.html` diretamente no seu navegador, ou sirva a pasta com qualquer servidor HTTP estático:

```bash
# Opção A — extensão Live Server no VS Code (recomendado)
# Clique com botão direito em frontend/index.html → "Open with Live Server"

# Opção B — npx serve
npx serve frontend

# Opção C — Python (se disponível)
python -m http.server 8080 --directory frontend
```

Acesse **http://localhost:8080** (ou a porta do Live Server).

---

## 🌐 Endpoints da API

### `GET /api/aulas`
Retorna a lista de todas as aulas disponíveis.

```json
[
  {
    "id": "fracoes",
    "titulo": "Frações",
    "descricao": "Aprenda o que são frações...",
    "totalExercicios": 4
  }
]
```

### `GET /api/aulas/:aulaId`
Retorna o conteúdo completo de uma aula (sem gabaritos).

```json
{
  "titulo": "Frações",
  "descricao": "...",
  "teoria": "...",
  "exemplos": ["1/2 representa metade..."],
  "exercicios": [
    {
      "id": "ex-01",
      "tipo": "numerica",
      "enunciado": "Quanto é 1/4 + 2/4?",
      "dica": "Os denominadores são iguais..."
    }
  ]
}
```

### `POST /api/verificar`
Valida a resposta de um exercício.

**Request:**
```json
{
  "aulaId": "fracoes",
  "exercicioId": "ex-01",
  "resposta": "3/4"
}
```

**Response (acerto):**
```json
{ "correto": true, "mensagem": "Parabéns! Resposta correta." }
```

**Response (erro):**
```json
{
  "correto": false,
  "mensagem": "Resposta incorreta. Tente novamente.",
  "dica": "Os denominadores são iguais, some os numeradores."
}
```

---

## 📖 Aulas disponíveis

| # | Aula | Tópicos cobertos |
|---|---|---|
| 1 | ➕ Adição e Subtração | Soma com reagrupamento, subtração com empréstimo |
| 2 | ✖️ Multiplicação e Divisão | Tabuada, divisão exata, problemas práticos |
| 3 | ½ Frações | Representação, frações equivalentes, soma e subtração |
| 4 | % Porcentagem | Cálculo de %, desconto, problemas do cotidiano |
| 5 | 📐 Geometria | Área e perímetro de retângulos e quadrados |
| 6 | 🔢 Equações de 1º grau | Isolamento de incógnita, resolução passo a passo |

---

## 🛠️ Stack tecnológica

**Frontend**
- HTML5 semântico
- CSS3 (variáveis, Flexbox, Grid, media queries)
- JavaScript ES2020+ (Fetch API, async/await)

**Backend**
- Node.js 18+
- Express 4
- CORS habilitado

**Dados**
- JSON estático (`exercicios.json`) — sem banco de dados externo

---

## 📋 Regras do projeto

- Gabaritos ficam **exclusivamente no backend**, jamais no frontend.
- Nenhum dado pessoal do aluno é coletado ou armazenado.
- O conteúdo estático carrega mesmo com JavaScript desabilitado; apenas os exercícios interativos dependem de JS.
- Respostas numéricas aceitam tanto ponto (`1.5`) quanto vírgula (`1,5`) como separador decimal.

---

## 🤝 Como contribuir

1. Faça um fork do projeto
2. Crie uma branch: `git checkout -b feature/nova-aula`
3. Commit suas mudanças: `git commit -m 'feat: adiciona aula de geometria espacial'`
4. Push para a branch: `git push origin feature/nova-aula`
5. Abra um Pull Request

---

## 📄 Licença

Distribuído sob a licença MIT. Veja [`LICENSE`](LICENSE) para mais informações.

---

<div align="center">

Feito com ❤️ para tornar a matemática mais acessível

</div>
