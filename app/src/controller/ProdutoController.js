const Produto = require('../model/Produto');

const ProdutoController = {
    listar: (req, res) => {
        Produto.buscarTodos((err, produtos) => {
            if (err) return res.status(500).json({ erro: "Erro ao listar" });
            res.json(produtos);
        });
    },

    buscarUm: (req, res) => {
        Produto.buscarPorId(req.params.id, (err, produto) => {
            if (err || !produto) return res.status(404).json({ erro: "Não encontrado" });
            res.json(produto);
        });
    },

    cadastrar: (req, res) => {
        Produto.criar(req.body, (err) => {
            if (err) return res.status(500).send("Erro ao cadastrar");
            res.redirect('/listar-produtos');
        });
    },

    editar: (req, res) => {
        Produto.atualizar(req.params.id, req.body, (err) => {
            if (err) return res.status(500).send("Erro ao atualizar");
            res.redirect('/listar-produtos');
        });
    },

    deletar: (req, res) => {
        Produto.excluir(req.params.id, (err) => {
            if (err) return res.status(500).send("Erro ao deletar");
            res.redirect('/listar-produtos');
        });
    }
};

module.exports = ProdutoController;