const http = require("node:http");
const { add } = require("./app");

http.createServer((req, res) => {
  res.end(`Hello! 2 + 3 = ${add(2, 3)}`);
}).listen(3000);
