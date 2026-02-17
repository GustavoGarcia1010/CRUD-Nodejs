<div align="center">
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" width="80" alt="Node.js Logo" />
  <h1>🚀 CRUD Node-MySQL Profissional</h1>
  
  <p>
    <b>Sistema robusto de gestão de produtos e categorias com arquitetura MVC.</b>
  </p>

  <p>
    <img src="https://img.shields.io/github/repo-size/seu-usuario/projeto?style=for-the-badge&color=7159c1" alt="Repo Size">
    <img src="https://img.shields.io/github/languages/top/seu-usuario/projeto?style=for-the-badge&color=7159c1" alt="Top Language">
    <img src="https://img.shields.io/github/last-commit/seu-usuario/projeto?style=for-the-badge&color=7159c1" alt="Last Commit">
  </p>
</div>

---

## 📖 Sobre o Projeto
Este projeto é um ecossistema completo para controle de inventário. Ele resolve o desafio de manter a **integridade referencial** entre produtos e categorias, utilizando chaves estrangeiras no MySQL e uma interface dinâmica que consome APIs internas para preenchimento de dados.

### 📍 Diferenciais Técnicos:
- **Arquitetura MVC:** Separação clara entre Dados (Model), Interface (View) e Lógica (Controller).
- **Relacionamento SQL:** Implementação real de `FOREIGN KEY` (1:N).
- **UX Dinâmica:** Carregamento de categorias via Fetch API, evitando refresh desnecessário da página.

---

## 🏗️ Arquitetura MVC (Model-View-Controller)

O projeto foi estruturado seguindo o padrão **MVC**, dividindo a aplicação em três camadas independentes para facilitar a manutenção:



### 🔹 Model (Camada de Dados)
Localizada em `app/src/model/`, é a única camada que "fala" com o banco de dados.
- Realiza as queries SQL (`INSERT`, `SELECT`, `DELETE`).
- Trata os dados brutos vindos do driver `mysql2`.

### 🔹 View (Camada de Interface)
Localizada em `app/src/view/` e `app/public/`.
- Páginas HTML5 e estilização CSS3.
- Contém o JavaScript cliente que consome a API de categorias para popular os formulários dinamicamente.

### 🔹 Controller (Camada de Lógica)
Localizada em `app/src/controller/`.
- Atua como intermediário: recebe a requisição do usuário, pede ao Model o que precisa e decide se redireciona para uma nova página ou envia um JSON.



---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia | Status |
| :--- | :--- | :---: |
| **Runtime** | Node.js | ✅ |
| **Framework** | Express | ✅ |
| **Banco de Dados** | MySQL | ✅ |
| **Frontend** | HTML/CSS/JS | ✅ |

---

## 📂 Estrutura de Pastas

```bash
.
├── 📂 app      # Arquivos estáticos (CSS, Assets)
│   └── 📂 src
|       |── 📂 public
│       ├── 📂 controller  # Métodos de controle (cadastrar, listar, deletar)
│       ├── 📂 model       # Conexão e queries SQL
│       ├── 📂 routes      # Definição dos endpoints
│       └── 📂 view        # Interfaces (HTML)
├── 📄 server.js           # Ponto de entrada da aplicação
└── 📄 package.json        # Gerenciador de dependências