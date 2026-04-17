const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

async function criarBanco() {
  const db = await open({
    filename: "./database.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
  
    CREATE TABLE IF NOT EXISTS voluntarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      telefone TEXT NOT NULL,
      email TEXT NOT NULL,
      mensagem TEXT NOT NULL
    );




  `);

  console.log("Tabelas de VOLUNTARIOS criadas com sucesso!");
  

  await db.exec(`
    INSERT INTO  voluntarios(nome,telefone,email,mensagem)VALUES
    ('voluntario', 'telefone do voluntario', 'email voluntario',
     'mensagem voluntario')
    `);
    const todososvoluntarios = await db.all('SELECT * FROM voluntarios')
    console.table(todososvoluntarios)
    return db;
};

module.exports = { criarBanco };