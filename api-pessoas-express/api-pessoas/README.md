# API de Pessoas — Express.js + JSON Server

API REST para gerenciamento de cadastro de pessoas, desenvolvida com **Express.js**
como camada principal e **JSON Server** como fonte de persistência dos dados.

## Arquitetura

```
Cliente
  |
  v
Express.js  (regras, validações, middlewares)
  |
  v
JSON Server (porta 3001)
  |
  v
db.json
```

Todas as operações de CRUD passam obrigatoriamente pelo Express. O aluno/cliente
nunca acessa o `db.json` diretamente.

Fluxo interno da aplicação Express:

```
Route -> Middleware -> Controller -> Service -> JSON Server
```

## 1. Como instalar o projeto

Pré-requisitos: Node.js 18 ou superior (usa `fetch` nativo, sem dependências
HTTP externas).

```bash
npm install
```

Isso instala apenas o `express` (dependência de produção) e o `json-server`
(dependência de desenvolvimento).

Se o `json-server` não estiver nas dependências, instale com:

```bash
npm install json-server --save-dev
```

## 2. Como executar o JSON Server

Em um terminal, na raiz do projeto:

```bash
npm run json-server
```

Isso executa:

```bash
json-server --watch db.json --port 3001
```

O JSON Server ficará disponível em `http://localhost:3001`.

## 3. Como executar o Express

Em **outro terminal**, na raiz do projeto:

```bash
npm start
```

ou, em modo desenvolvimento (com reinício automático via nodemon):

```bash
npm run dev
```

O Express ficará disponível em `http://localhost:3000`.

> Importante: o JSON Server precisa estar rodando antes das requisições ao
> Express, pois o Express repassa as operações para ele.

## 4. Rotas disponíveis

| Método | Rota            | Descrição            |
|--------|-----------------|-----------------------|
| GET    | /pessoas        | Listar pessoas        |
| GET    | /pessoas/:id    | Buscar pessoa por ID  |
| POST   | /pessoas        | Cadastrar pessoa      |
| PUT    | /pessoas/:id    | Atualizar pessoa      |
| DELETE | /pessoas/:id    | Excluir pessoa        |

### Exemplo de corpo para POST/PUT

```json
{
  "nome": "Pedro Santos",
  "idade": 28,
  "email": "pedro@email.com"
}
```

## 5. Regras de validação

O cadastro/atualização é recusado (`400 Bad Request`) quando:

- `nome` não for informado ou estiver vazio;
- `idade` não for informada, não for um número, for menor que 0 ou maior que 120;
- `email` não for informado ou tiver formato inválido.

Exemplo de erro de idade:

```json
{
  "erro": "A idade deve estar entre 0 e 120 anos."
}
```

Buscar/atualizar/excluir uma pessoa inexistente retorna `404 Not Found`:

```json
{
  "erro": "Pessoa não encontrada"
}
```

## 6. Como utilizar os filtros (Query Params)

A listagem de pessoas (`GET /pessoas`) aceita filtros por idade:

| Query Param  | Efeito                                   | Exemplo                                   |
|--------------|-------------------------------------------|--------------------------------------------|
| `idade`      | Retorna pessoas com idade exata           | `GET /pessoas?idade=30`                    |
| `idadeMin`   | Retorna pessoas com idade >= valor        | `GET /pessoas?idadeMin=18`                 |
| `idadeMax`   | Retorna pessoas com idade <= valor        | `GET /pessoas?idadeMax=30`                 |
| ambos        | Retorna pessoas dentro da faixa etária    | `GET /pessoas?idadeMin=18&idadeMax=30`     |

O filtro é aplicado pelo próprio Express, depois de buscar os dados no JSON
Server (camada de Controller).

## 7. Como os middlewares foram implementados

Todos os middlewares personalizados ficam em `src/middlewares/`:

- **`log.middleware.js`** — registrado **globalmente** em `app.js`. Registra,
  para toda requisição recebida, o timestamp, o método HTTP e a URL, e chama
  `next()` para continuar o fluxo. Exemplo de log gerado:
  ```
  [2026-08-30 10:15:22] GET /pessoas
  [2026-08-30 10:15:30] POST /pessoas
  ```

- **`pessoa.middleware.js`** — valida `nome` e `email`. Usado em `POST` e
  `PUT` de `/pessoas`, antes do middleware de idade.

- **`idade.middleware.js`** — middleware **obrigatório** de validação de
  idade, aplicado apenas em `POST /pessoas` e `PUT /pessoas/:id`. Valida a
  regra `0 <= idade <= 120`. Se inválida, interrompe a requisição com
  `400 Bad Request`; se válida, chama `next()` e o fluxo segue para o
  Controller.

- **`error.middleware.js`** — middleware global de tratamento de erros,
  registrado por último em `app.js`. Captura qualquer erro não tratado
  (ex.: falha de comunicação com o JSON Server) e responde com
  `500 Internal Server Error`.

Fluxo completo para `POST`/`PUT`:

```
Requisição -> Log Middleware -> Routes -> pessoa.middleware -> idade.middleware -> Controller -> Service -> JSON Server
```

Fluxo para `GET`/`DELETE`:

```
Requisição -> Log Middleware -> Routes -> Controller -> Service -> JSON Server
```

## 8. Estrutura do projeto

```
src/
├── controllers/
│   └── pessoa.controller.js
├── routes/
│   └── pessoa.routes.js
├── services/
│   └── pessoa.service.js
├── middlewares/
│   ├── log.middleware.js
│   ├── idade.middleware.js
│   ├── pessoa.middleware.js
│   └── error.middleware.js
├── config/
│   └── env.js
├── app.js
└── server.js

db.json
package.json
README.md
```

## 9. Status HTTP utilizados

| Código | Situação                                     |
|--------|-----------------------------------------------|
| 200    | Operação de leitura/atualização bem-sucedida  |
| 201    | Pessoa criada com sucesso                     |
| 204    | Pessoa excluída com sucesso (sem conteúdo)    |
| 400    | Dados inválidos na requisição                 |
| 404    | Pessoa ou rota não encontrada                 |
| 500    | Erro interno do servidor                      |

## 10. Testes sugeridos (Postman / Insomnia / Thunder Client / REST Client)

1. **Cadastro válido** — `POST /pessoas` com nome, idade e email corretos → `201`.
2. **Cadastro com idade inválida** — `POST /pessoas` com `idade: 150` → `400`,
   rejeitado pelo middleware de idade.
3. **Listagem** — `GET /pessoas` → `200` com a lista completa.
4. **Busca por ID** — `GET /pessoas/1` → `200` com os dados da pessoa.
5. **Pessoa inexistente** — `GET /pessoas/999` → `404`.
6. **Filtro por idade exata** — `GET /pessoas?idade=30`.
7. **Filtro por faixa etária** — `GET /pessoas?idadeMin=18&idadeMax=30`.
8. **Atualização** — `PUT /pessoas/1` com dados válidos → `200`.
9. **Atualização com idade inválida** — `PUT /pessoas/1` com `idade: 200` →
   `400`, middleware impede a atualização.
10. **Exclusão** — `DELETE /pessoas/1` → `204`.

Um arquivo com exemplos prontos de requisições pode ser encontrado em
[`requests.http`](./requests.http) (compatível com a extensão REST Client do
VS Code).
