const Categoria = require('../model/Categoria');

const CategoriaController = {
    buscarParaFormulario: (req, res) => {
        Categoria.listarTodas((err, resultados) => {
            if (err) {
                console.error("ERRO NO BANCO:", err); // Olhe o terminal do VS Code
                return res.status(500).json({ error: err.message });
            }
            console.log("Categorias encontradas:", resultados); // Deve aparecer no terminal
            res.json(resultados); 
        });
    }
};

module.exports = CategoriaController;