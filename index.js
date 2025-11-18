const jsonServer = require("json-server");

const server = jsonServer.create();

const middlware = jsonServer.defaults();

const route = jsonServer.router("db.json");

server.use(middlware);
server.use(route);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Sever is running at ", PORT);
});
