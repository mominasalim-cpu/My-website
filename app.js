const http = require("http");

const name = "Momina Salim";
const age = 21;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <h1>Hello, ${name}!</h1>
    <p>Age: ${age}</p>
    <p>My first Node.js application is running.</p>
  `);
});

server.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});