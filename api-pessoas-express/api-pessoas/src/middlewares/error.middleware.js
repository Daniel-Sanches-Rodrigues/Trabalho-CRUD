/**
 * Middleware Global de Tratamento de Erros
 * -----------------------------------------
 * Captura qualquer erro não tratado nos controllers/services
 * (ex.: falha de comunicação com o JSON Server) e devolve
 * uma resposta padronizada com status 500.
 *
 * Deve ser registrado por último em app.js.
 */
function errorMiddleware(err, req, res, next) {
  console.error("Erro não tratado:", err.message);

  res.status(500).json({
    erro: "Erro interno no servidor.",
  });
}

module.exports = errorMiddleware;
