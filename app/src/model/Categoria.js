const db = require('./Conxexao'); // Verifique se o nome do arquivo está Conxexao.js mesmo

class Categoria {
   // Dentro de Categoria.js
static listarTodas(callback) {
    // Se no MySQL você criou "Categoria" (singular), use "Categoria"
    const sql = "SELECT * FROM Categoria"; 
    db.query(sql, callback);
}
}

module.exports = Categoria;