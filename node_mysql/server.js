const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());

// Serve os arquivos estáticos (HTML, CSS, JS) da pasta atual
app.use(express.static(__dirname));

// Configuração do Banco de Dados
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'senha_mestra',
  database: 'meu_app',
  port: 3307, // <--- MUITO IMPORTANTE: mude para 3307 aqui
  waitForConnections: true,
  connectionLimit: 10
});

// Teste de conexão
pool.getConnection((err, conn) => {
  if (err) console.error(' Erro no MySQL:', err.message);
  else { console.log(' Conexão com o MySQL OK!'); conn.release(); }
});

// Rota para buscar usuários
app.get('/usuarios', (req, res) => {
  pool.query('SELECT * FROM usuarios ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.json(results);
  });
});

// Rota para cadastrar usuários
app.post('/usuarios', (req, res) => {
  const { nome, email } = req.body;
  pool.query('INSERT INTO usuarios (nome, email) VALUES (?, ?)', [nome, email], (err, result) => {
    if (err) return res.status(500).json({ erro: err.message });
    res.status(201).json({ id: result.insertId, nome, email });
  });
});

app.listen(3000, () => {
  console.log(' Servidor rodando em http://localhost:3000');
});