const db = require('./Conxexao');

const Produto = {
    buscarTodos: (callback) => {
        db.query("SELECT * FROM produto", callback);
    },

    buscarPorId: (id, callback) => {
        db.query("SELECT * FROM produto WHERE IdProduto = ?", [id], (err, results) => {
            callback(err, results ? results[0] : null);
        });
    },

    criar: (dados, callback) => {
        const sql = "INSERT INTO produto (Nome, Preco, IdCategoria) VALUES (?, ?, ?)";
        const valores = [dados.nome, dados.preco, dados.IdCategoria];
        db.query(sql, valores, callback);
    },

    atualizar: (id, dados, callback) => {
    // 1. Verifique se no seu banco de dados o nome é 'id' ou 'IdProduto'
    // Se for 'IdProduto', troque o final da query para: WHERE IdProduto = ?
    const sql = "UPDATE produto SET Nome = ?, Preco = ?, IdCategoria = ? WHERE IdProduto = ?";
    
    const valores = [dados.nome, dados.preco, dados.IdCategoria, id];

    db.query(sql, valores, (err, result) => {
        if (err) {
            console.error("❌ Erro no SQL:", err.sqlMessage);
            return callback(err);
        }

        // 2. Log crucial para saber se o banco encontrou o registro
        if (result.affectedRows === 0) {
            console.warn("⚠️ Atenção: O SQL rodou, mas NENHUMA linha foi alterada. Verifique se o ID existe.");
        } else {
            console.log("✅ Sucesso! Linhas alteradas:", result.affectedRows);
        }

        callback(null, result);
    });
},

    excluir: (id, callback) => {
        db.query("DELETE FROM produto WHERE IdProduto = ?", [id], callback);
    }
};

module.exports = Produto;