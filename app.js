const { log } = require("console");
const express = require("express");
const fs = require("fs"); //ler e escrever
const app = express();
const port = 3000;
const filr = "logs.txt";


function readLogs() {
  let logs = "";
  if (fs.existsSync(file)) {
    logs = fs.readFileSync(file, "utf-8");
  }
  return logs;
}

function writeLogs(dados) {
  fs.writeFileSync(file, dados);
}

//3
app.use((req, res, next) => {
  let logs = readLogs();

  //6
  logs +=
    "/n" +
    new Date().toISOString() +
    ",\t" +
    req.method +
    ",\t" +
    req.path +
    ", ";
  writeLogs(logs);
  console.log(logs);
  next();
});

//4a
app.get("/", (req, res) => {
  res.writeHead(200, { "content-type": "text/plain" });
  res.end("<h1>ola </h1>");
});



//4b
app.get("/html", (req, res) => {
  res.writeHead(200, { "content-type": "text/html" });
  res.end("<h1>boas </h1>");
});

//4c
app.get("/html2", (req, res) => {
  const htmlContents = fs.readFileSync("./index.html", "utf8");
  res.writeHead(200, { "content-type": "text/html" });
  res.end(htmlContents);
});

//4e
app.get("/html3", (req, res) => {
  let htmlContents = fs.readFileSync("./index.html", "utf8");
  htmlContents = htmlContents.replace("{{data}}", new Date().toISOString());
  res.writeHead(200, { "content-type": "text/html" });
  res.end(htmlContents);
});

//5a parametro
app.get("/users/:name/:idade", (req, res) => {
  res.send("boas " + req.params.name + " tens " + req.params.idade);
});

//5b query
app.get("/users", (req, res) => {
  res.send("boas " + req.query.name + " tens " + req.query.idade);
});

//7
app.get("/logs", (req, res) => {
  const logs = readLogs();
  res.writeHead(200, { "content-type": "text/plain" });
  res.end(logs);
});

//8
app.get("/logsDL", (req, res) => {
  const logs = readLogs();
  res.writeHead(200, {
    "content-type": "text/plain",
    "content-disposition": "attachment;filename='ficheiroDeLogs.txt'",
  });
  res.end(logs);
});

//8...baixar
app.get("/logsDL2", (req, res) => {
  res.download(file, "ficheiroDeLogs.txt");
});

// app.get("/clear", (req, res) => {
//   res.download(file, "ficheiroDeLogs.txt");
// });

app.listen(port, () => {
  console.log(`example app listering on port ${port}`);
});
