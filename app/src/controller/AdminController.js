const bcrypt = require('bcrypt');
const AdminModel = require('../model/Administrador');

const AdminController = {
    // Processa o Login
    login: (req, res) => {
        const { email, senha } = req.body;

        AdminModel.buscarPorEmail(email, (err, admin) => {
            if (err || !admin) {
                return res.status(401).send('Usuário não encontrado');
            }

            // Compara a senha digitada com a senha criptografada no banco
            const senhaValida = bcrypt.compareSync(senha, admin.Senha);

            if (senhaValida) {
                // Aqui você iniciaria uma sessão ou enviaria um Token
                res.redirect('/');
            } else {
                res.status(401).send('Senha incorreta');
            }
        });
    }
};

module.exports = AdminController;