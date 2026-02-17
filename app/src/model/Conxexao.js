const mysql = require('mysql2');
require('dotenv').config(); // Carrega as variáveis do .env

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

connection.connect((err) => {
    if (err) {
        console.error('❌ Erro de conexão:', err.message);
        return;
    }
    console.log('✅ Banco de Dados conectado via variáveis de ambiente!');
});

module.exports = connection;