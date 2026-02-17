const express = require('express');
const path = require('path');
const router = require('./routes/router');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Pega o caminho absoluto da pasta 'public' que está no mesmo nível que este app.js
const publicPath = path.resolve(__dirname, 'public');

// EXIBE NO TERMINAL PARA VOCÊ CONFERIR (Copie esse caminho e veja se o index está lá)
console.log("-----------------------------------------");
console.log("PASTA PÚBLICA LOCALIZADA EM:", publicPath);
console.log("-----------------------------------------");

// Serve os arquivos da public (CSS, JS, Index.html)
app.use(express.static(publicPath));

// Usa as rotas
app.use('/', router);

module.exports = app;