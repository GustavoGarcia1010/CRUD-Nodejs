const express = require('express');
const router = express.Router();
const path = require('path');
const ProdutoController = require('../controller/ProdutoController');
const CategoriaController = require('../controller/CategoriaController');

// Define os caminhos subindo um nível (..) para sair de 'routes' e entrar em 'src'
const publicPath = path.resolve(__dirname, '..', 'public');
const viewPath = path.resolve(__dirname, '..', 'view');

// ROTA RAIZ - Força o envio do index.html
router.get('/', (req, res) => {
    res.sendFile(path.join(publicPath, 'index.html'));
});

// NAVEGAÇÃO
router.get('/cadastro', (req, res) => res.sendFile(path.join(viewPath, 'CadastroProduto.html')));
router.get('/listar-produtos', (req, res) => res.sendFile(path.join(viewPath, 'ListarProduto.html')));
router.get('/alterar', (req, res) => res.sendFile(path.join(viewPath, 'AlterarProduto.html')));

// API
router.get('/listar', ProdutoController.listar); 
router.post('/produto/cadastrar', ProdutoController.cadastrar);

router.get('/api/categorias', CategoriaController.buscarParaFormulario);

module.exports = router;