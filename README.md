# Sistema de Gestão de Estoque — React + Node.js + MySQL

![Tela do projeto](screenshot.png)

Projeto full-stack completo: cadastro, edição, exclusão e listagem de produtos,
com resumo de estoque (total de itens e valor total).

---

## ⚠️ Antes de começar: pré-requisitos

Verifique se você tem isso instalado. Sem isso, os comandos SEMPRE vão dar erro:

1. **Node.js** (versão 18 ou superior)
   - Verifique abrindo o cmd e digitando: `node -v`
   - Se der erro "não é reconhecido", baixe em: https://nodejs.org (escolha a versão LTS)
2. **MySQL** instalado e rodando (MySQL Server + Workbench, ou XAMPP com MySQL)
   - Se não tem, baixe: https://dev.mysql.com/downloads/installer/

---

## 📁 Passo 1 — Extrair o projeto

Extraia o zip em um local simples, por exemplo: `C:\projetos\sistema-estoque`
(evite espaços ou acentos no caminho da pasta).

---

## 🗄️ Passo 2 — Criar o banco de dados

1. Abra o MySQL Workbench (ou o terminal do MySQL).
2. Abra o arquivo `backend/database.sql`.
3. Execute o script inteiro (ele cria o banco `sistema_estoque` e a tabela `produtos`).

---

## ⚙️ Passo 3 — Configurar o backend

1. Abra o cmd **dentro da pasta backend**:
   - Navegue até a pasta pelo Explorador de Arquivos → clique na barra de endereço →
     digite `cmd` e aperte Enter. Isso já abre o cmd na pasta certa.
2. Copie o arquivo `.env.example` e renomeie a cópia para `.env`
3. Abra o `.env` e ajuste `DB_USER` e `DB_PASSWORD` com o usuário/senha do seu MySQL
   (se você não sabe, geralmente é usuário `root` e a senha que você definiu na instalação).
4. No cmd, rode:
   ```
   npm install
   ```
5. Depois rode:
   ```
   npm start
   ```
6. Se aparecer `✅ Conectado ao MySQL com sucesso!` e `🚀 Servidor rodando em http://localhost:5000`,
   está funcionando. **Deixe esse cmd aberto.**

---

## 💻 Passo 4 — Rodar o frontend

1. Abra um **segundo cmd**, agora dentro da pasta `frontend` (mesmo processo do passo 3.1).
2. Rode:
   ```
   npm install
   ```
3. Depois rode:
   ```
   npm run dev
   ```
4. Vai aparecer um link tipo `http://localhost:3000` — abra no navegador.

Pronto: o sistema estará funcionando, salvando os dados de verdade no MySQL.

---

## 🔧 Erros mais comuns e como resolver

| Erro no cmd | Causa provável | Solução |
|---|---|---|
| `'npm' não é reconhecido` | Node.js não instalado ou não reiniciou o PC | Instale o Node.js e reinicie o computador |
| `Cannot find module` | Rodou `npm start` antes do `npm install` | Rode `npm install` primeiro, na mesma pasta |
| `ECONNREFUSED` ou `Erro ao conectar no MySQL` | MySQL não está rodando, ou senha errada no `.env` | Abra o MySQL Workbench e veja se o servidor está ativo (ícone verde). Confira usuário/senha no `.env` |
| `EADDRINUSE: address already in use` | Já tem algo rodando na porta 5000 ou 3000 | Feche outros cmds abertos com `npm start`/`npm run dev`, ou mude a porta no `.env` / `vite.config.js` |
| Tela branca no navegador / "Não foi possível conectar ao backend" | Backend não está rodando | Confirme que o cmd do backend está aberto e mostrando "Servidor rodando" |

**Se der um erro diferente desses:** copie a mensagem completa que aparece no cmd
e me mande — eu te digo exatamente o que fazer.

---

## 🚀 Publicar o projeto (para colocar no LinkedIn/GitHub)

Depois que estiver rodando local, a forma mais simples de colocar online e gratuita:
- **Frontend:** Vercel (vercel.com) — conecta direto no GitHub
- **Backend + banco:** Railway (railway.app) — tem MySQL gratuito incluso

Posso te guiar passo a passo nisso também quando quiser.

---

## 🧱 Estrutura do projeto

```
sistema-estoque/
├── backend/
│   ├── config/db.js       → conexão com MySQL
│   ├── routes/produtos.js → rotas CRUD (GET, POST, PUT, DELETE)
│   ├── database.sql       → script de criação do banco
│   ├── server.js          → arquivo principal do Express
│   └── .env.example       → modelo de configuração
└── frontend/
    ├── src/
    │   ├── components/ProdutoForm.jsx
    │   ├── components/ProdutoTabela.jsx
    │   ├── App.jsx
    │   └── index.css
    └── index.html
```
