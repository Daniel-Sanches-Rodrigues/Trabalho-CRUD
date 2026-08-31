const app = require("./app");
const { EXPRESS_PORT, JSON_SERVER_URL } = require("./config/env");

app.listen(EXPRESS_PORT, () => {
  console.log(`Express rodando em http://localhost:${EXPRESS_PORT}`);
  console.log(`Consumindo JSON Server em ${JSON_SERVER_URL}`);
});
