/**
 * Controller de Pessoas
 * ----------------------
 * Recebe as requisições já validadas pelos middlewares e delega
 * as operações de persistência para o service. Não acessa o
 * JSON Server nem o db.json diretamente.
 */
const pessoaService = require("../services/pessoa.service");

/**
 * GET /pessoas
 * Lista todas as pessoas, aplicando filtros opcionais por idade
 * via query params: idade, idadeMin, idadeMax.
 */
async function listarPessoas(req, res, next) {
  try {
    const { idade, idadeMin, idadeMax } = req.query;

    let pessoas = await pessoaService.listarPessoas();

    if (idade !== undefined) {
      const idadeExata = Number(idade);
      pessoas = pessoas.filter((p) => p.idade === idadeExata);
    }

    if (idadeMin !== undefined) {
      const min = Number(idadeMin);
      pessoas = pessoas.filter((p) => p.idade >= min);
    }

    if (idadeMax !== undefined) {
      const max = Number(idadeMax);
      pessoas = pessoas.filter((p) => p.idade <= max);
    }

    res.status(200).json(pessoas);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /pessoas/:id
 */
async function buscarPessoaPorId(req, res, next) {
  try {
    const { id } = req.params;
    const pessoa = await pessoaService.buscarPessoaPorId(id);

    if (!pessoa) {
      return res.status(404).json({ erro: "Pessoa não encontrada" });
    }

    res.status(200).json(pessoa);
  } catch (err) {
    next(err);
  }
}

/**
 * POST /pessoas
 * A validação de nome/email e idade já ocorreu nos middlewares
 * antes de chegar aqui.
 */
async function criarPessoa(req, res, next) {
  try {
    const { nome, idade, email } = req.body;

    const novaPessoa = await pessoaService.criarPessoa({
      nome,
      idade: Number(idade),
      email,
    });

    res.status(201).json(novaPessoa);
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /pessoas/:id
 */
async function atualizarPessoa(req, res, next) {
  try {
    const { id } = req.params;
    const { nome, idade, email } = req.body;

    const pessoaAtualizada = await pessoaService.atualizarPessoa(id, {
      nome,
      idade: Number(idade),
      email,
    });

    if (!pessoaAtualizada) {
      return res.status(404).json({ erro: "Pessoa não encontrada" });
    }

    res.status(200).json(pessoaAtualizada);
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /pessoas/:id
 */
async function excluirPessoa(req, res, next) {
  try {
    const { id } = req.params;
    const excluida = await pessoaService.excluirPessoa(id);

    if (!excluida) {
      return res.status(404).json({ erro: "Pessoa não encontrada" });
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listarPessoas,
  buscarPessoaPorId,
  criarPessoa,
  atualizarPessoa,
  excluirPessoa,
};
