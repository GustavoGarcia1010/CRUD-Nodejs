const express = require('express');
const router = express.Router();
const path = require('path');
const ProdutoController = require('../controller/ProdutoController');
const CategoriaController = require('../controller/CategoriaController');

const viewPath = path.resolve(__dirname, '..', 'view');

// NAVEGAÇÃO
router.get('/listar-produtos', (req, res) => res.sendFile(path.join(viewPath, 'ListarProduto.html')));
router.get('/alterar', (req, res) => res.sendFile(path.join(viewPath, 'AlterarProduto.html')));
router.get('/cadastro', (req, res) => res.sendFile(path.join(viewPath, 'CadastroProduto.html')));
router.get('/deletar', (req, res) => res.sendFile(path.join(viewPath, 'DeletarProduto.html')));
// API
router.get('/api/produtos', ProdutoController.listar);
router.get('/api/produto/:id', ProdutoController.buscarUm);
router.post('/produto/cadastrar', ProdutoController.cadastrar);
router.post('/produto/editar/:id', ProdutoController.editar);
router.get('/produto/deletar/:id', ProdutoController.deletar);
router.get('/api/categorias', CategoriaController.buscarParaFormulario);

module.exports = router;