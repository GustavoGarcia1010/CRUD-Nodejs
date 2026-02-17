const db = require('./Conxexao');

const Administrador = {
    // Criar um novo administrador (Ex: Cadastro)
    cadastrar: (dados, callback) => {
        const sql = 'INSERT INTO Administrador (Nome, Email, Senha) VALUES (?, ?, ?)';
        db.query(sql, [dados.nome, dados.email, dados.senha], callback);
    },

    // Buscar administrador por email (Útil para o Login)
    buscarPorEmail: (email, callback) => {
        const sql = 'SELECT * FROM Administrador WHERE Email = ?';
        db.query(sql, [email], (err, results) => {
            if (err) return callback(err, null);
            callback(null, results[0]); // Retorna apenas o primeiro usuário encontrado
        });
    }
};

module.exports = Administrador;