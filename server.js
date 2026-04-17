const express = require("express");
const { criarBanco } = require("./database");

const app = express();
app.use(express.json());

let db;

app.get("/", (req, res) => {
  res.send("API de voluntarios rodando em http://localhost:3000 🚀");
});

app.post("/voluntarios", async (req, res) => {
  try {
    const { nome,telefone, email,mensagem } = req.body;

    await db.run(
      `INSERT INTO voluntarios
      (nome, telefone,email,mensagem)
      VALUES (?, ?, ?, ?)`,
      [nome, telefone,email,mensagem]
    );

    res.send("Voluntario cadastrado com sucesso!");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.get("/voluntarios", async (req, res) => {
  try {
    const dados = await db.all("SELECT * FROM voluntarios");
    res.json(dados);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.get("/voluntarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const voluntario = await db.get(
      "SELECT * FROM voluntarios WHERE id = ?",
      [id]
    );

    res.json(voluntario); // ✅ corrigido
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.put("/voluntarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.run(
      `UPDATE voluntarios SET status = "Inativo" WHERE id = ?`,
      [id]
    );

    res.send("Status atualizado!");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.delete("/voluntarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.run("DELETE FROM voluntarios WHERE id = ?", [id]);

    res.send("Voluntario removido!");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

async function start() {
  try {
    db = await criarBanco();
    console.log("Banco conectado ✅");

    app.listen(3000, () => {
      console.log("Servidor rodando em http://localhost:3000 🚀");
    });
  } catch (error) {
    console.error("Erro ao iniciar:", error);
  }
}

start();