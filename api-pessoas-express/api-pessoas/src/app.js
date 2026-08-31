/**
 * Configuração da aplicação Express.
 * Fluxo global: Requisição -> Log Middleware -> Rotas -> Controller
 */
const express = require("express");

const logMiddleware = require("./middlewares/log.middleware");
const errorMiddleware = require("./middlewares/error.middleware");
const pessoaRoutes = require("./routes/pessoa.routes");

const app = express();

// Permite receber JSON no corpo das requisições
app.use(express.json());

// Middleware de log aplicado globalmente a todas as requisições
app.use(logMiddleware);

// Rotas da API
app.use("/pessoas", pessoaRoutes);

// Rota raiz simples, útil para checar se a API está no ar
app.get("/", (req, res) => {
  res.status(200).json({ mensagem: "API de Pessoas rodando com sucesso." });
});

// Rota não encontrada
app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada." });
});

// Middleware global de tratamento de erros (deve ser o último)
app.use(errorMiddleware);

module.exports = app;
