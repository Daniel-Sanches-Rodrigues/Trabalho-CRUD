/**
 * Configurações centrais da aplicação.
 * Mantém as portas e URLs em um único lugar, facilitando manutenção.
 */
module.exports = {
  EXPRESS_PORT: process.env.EXPRESS_PORT || 3000,
  JSON_SERVER_URL: process.env.JSON_SERVER_URL || "http://localhost:3001",
};
