const db = require('./Conxexao'); // Nome conforme sua imagem

const Produto = {
    buscarTodos: (callback) => {
        const sql = "SELECT * FROM produto";
        db.query(sql, callback);
    },

    criar: (dados, callback) => {
        const sql = "INSERT INTO produto (Nome, Preco, IdCategoria ) VALUES (?, ?, ?)";
        const valores = [dados.nome, dados.preco, dados.IdCategoria];
        db.query(sql, valores, callback);
    },

    remover: (id, callback) => {
        const sql = "DELETE FROM produto WHERE id = ?";
        db.query(sql, [id], callback);
    }
};

module.exports = Produto;