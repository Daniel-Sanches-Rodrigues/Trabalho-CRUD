/**
 * Middleware de Validação de Idade
 * --------------------------------
 * Regra: 0 <= idade <= 120
 *
 * Deve ser utilizado obrigatoriamente em:
 *   - POST /pessoas
 *   - PUT  /pessoas/:id
 *
 * Caso a idade seja inválida, interrompe a requisição com 400 Bad Request.
 * Caso seja válida, chama next() para continuar o fluxo (Controller -> Service).
 */
function validarIdade(req, res, next) {
  const { idade } = req.body;

  if (idade === undefined || idade === null || idade === "") {
    return res.status(400).json({ erro: "O campo idade é obrigatório." });
  }

  const idadeNumero = Number(idade);

  if (Number.isNaN(idadeNumero)) {
    return res.status(400).json({ erro: "A idade deve ser um número." });
  }

  if (idadeNumero < 0 || idadeNumero > 120) {
    return res.status(400).json({ erro: "A idade deve estar entre 0 e 120 anos." });
  }

  next();
}

module.exports = validarIdade;
