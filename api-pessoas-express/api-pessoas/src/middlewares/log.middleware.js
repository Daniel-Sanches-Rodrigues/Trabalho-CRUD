/**
 * Middleware de Log
 * ------------------
 * Registra todas as requisições recebidas pela API no formato:
 * [YYYY-MM-DD HH:mm:ss] METODO /caminho
 *
 * É aplicado GLOBALMENTE em app.js, portanto passa por todas as rotas.
 */
function logMiddleware(req, res, next) {
  const agora = new Date();

  const pad = (n) => String(n).padStart(2, "0");
  const dataFormatada =
    `${agora.getFullYear()}-${pad(agora.getMonth() + 1)}-${pad(agora.getDate())} ` +
    `${pad(agora.getHours())}:${pad(agora.getMinutes())}:${pad(agora.getSeconds())}`;

  console.log(`[${dataFormatada}] ${req.method} ${req.originalUrl}`);

  next();
}

module.exports = logMiddleware;
