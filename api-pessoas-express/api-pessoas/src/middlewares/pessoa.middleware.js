/**
 * Middleware de Validação de Dados de Pessoa (nome e email)
 * ----------------------------------------------------------
 * Regras:
 *   - nome não pode ser vazio nem ausente;
 *   - email é obrigatório e deve ter formato válido.
 *
 * A validação de idade é responsabilidade exclusiva do idade.middleware.js.
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validarPessoa(req, res, next) {
  const { nome, email } = req.body;

  if (nome === undefined || nome === null || String(nome).trim() === "") {
    return res.status(400).json({ erro: "O campo nome é obrigatório." });
  }

  if (email === undefined || email === null || String(email).trim() === "") {
    return res.status(400).json({ erro: "O campo email é obrigatório." });
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ erro: "O email informado possui formato inválido." });
  }

  next();
}

module.exports = validarPessoa;
