const Produto = require('../model/Produto');

const ProdutoController = {
    cadastrar: (req, res) => { // Corrigido aqui: adicionado a seta =>
        // O log abaixo vai mostrar se o IdCategoria está vindo do HTML
        console.log("=== CONTEÚDO DO FORMULÁRIO ===", req.body);

        const novosDados = req.body;
        
        Produto.criar(novosDados, (err, resultado) => {
            if (err) {
                console.log("ERRO AO SALVAR:", err.sqlMessage);
                return res.status(500).send("Erro no banco: " + err.sqlMessage);
            }
            res.redirect('/');
        });
    }, // <-- VÍRGULA OBRIGATÓRIA AQUI

    listar: (req, res) => {
        Produto.buscarTodos((err, produtos) => {
            if (err) return res.status(500).send("Erro ao listar.");
            res.json(produtos);
        });
    },

    deletar: (req, res) => {
        const id = req.params.id;
        Produto.excluir(id, (err) => {
            if (err) return res.status(500).send("Erro ao deletar.");
            res.redirect('/listar-produtos');
        });
    }
};

module.exports = ProdutoController;