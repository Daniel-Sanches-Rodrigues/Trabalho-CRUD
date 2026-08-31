/**
 * Service de Pessoas
 * -------------------
 * Camada responsável por toda a comunicação com o JSON Server.
 * Os controllers NUNCA falam diretamente com o JSON Server nem com o db.json,
 * apenas com este service.
 *
 * Utiliza o `fetch` nativo do Node.js (disponível a partir do Node 18),
 * eliminando a necessidade de uma biblioteca HTTP externa.
 */
const { JSON_SERVER_URL } = require("../config/env");

/**
 * Lista todas as pessoas cadastradas.
 */
async function listarPessoas() {
  const response = await fetch(`${JSON_SERVER_URL}/pessoas`);
  return response.json();
}

/**
 * Busca uma pessoa pelo ID.
 * Retorna null caso não exista.
 */
async function buscarPessoaPorId(id) {
  const response = await fetch(`${JSON_SERVER_URL}/pessoas/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Falha ao buscar pessoa: ${response.status}`);
  }

  return response.json();
}

/**
 * Cria uma nova pessoa.
 */
async function criarPessoa(pessoa) {
  const response = await fetch(`${JSON_SERVER_URL}/pessoas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pessoa),
  });

  if (!response.ok) {
    throw new Error(`Falha ao criar pessoa: ${response.status}`);
  }

  return response.json();
}

/**
 * Atualiza uma pessoa existente.
 * Retorna null caso a pessoa não exista.
 */
async function atualizarPessoa(id, pessoa) {
  const existente = await buscarPessoaPorId(id);
  if (!existente) {
    return null;
  }

  const response = await fetch(`${JSON_SERVER_URL}/pessoas/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pessoa),
  });

  if (!response.ok) {
    throw new Error(`Falha ao atualizar pessoa: ${response.status}`);
  }

  return response.json();
}

/**
 * Exclui uma pessoa existente.
 * Retorna false caso a pessoa não exista.
 */
async function excluirPessoa(id) {
  const existente = await buscarPessoaPorId(id);
  if (!existente) {
    return false;
  }

  const response = await fetch(`${JSON_SERVER_URL}/pessoas/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Falha ao excluir pessoa: ${response.status}`);
  }

  return true;
}

module.exports = {
  listarPessoas,
  buscarPessoaPorId,
  criarPessoa,
  atualizarPessoa,
  excluirPessoa,
};
