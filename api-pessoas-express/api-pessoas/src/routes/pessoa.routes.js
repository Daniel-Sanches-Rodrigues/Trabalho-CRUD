/**
 * Rotas de Pessoas
 * -----------------
 * Fluxo esperado:
 *   POST/PUT -> pessoaMiddleware -> idadeMiddleware -> Controller
 *   GET/DELETE -> Controller (log já ocorreu globalmente em app.js)
 */
const express = require("express");
const router = express.Router();

const pessoaController = require("../controllers/pessoa.controller");
const validarPessoa = require("../middlewares/pessoa.middleware");
const validarIdade = require("../middlewares/idade.middleware");

// Listar pessoas (com suporte a filtros via query params)
router.get("/", pessoaController.listarPessoas);

// Buscar pessoa por ID
router.get("/:id", pessoaController.buscarPessoaPorId);

// Cadastrar pessoa
router.post("/", validarPessoa, validarIdade, pessoaController.criarPessoa);

// Atualizar pessoa
router.put("/:id", validarPessoa, validarIdade, pessoaController.atualizarPessoa);

// Excluir pessoa
router.delete("/:id", pessoaController.excluirPessoa);

module.exports = router;
