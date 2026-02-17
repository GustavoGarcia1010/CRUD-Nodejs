const app = require('./app/src/app'); // Caminho da raiz até o arquivo app.js
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});