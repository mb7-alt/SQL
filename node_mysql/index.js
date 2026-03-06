const express = require('express')
const mysql = require('mysql2')
const app = express()
app.use(express.json())

const cors = require('cors')
app.use(cors())



//configuração do banco
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'senha_mestra',
    database: 'meu_app'
})

//endpoint de cadastro
app.post('/usuarios', (req, res) => {
    const {nome, email} = req.body
    const sql = 'INSERT INTO usuarios (nome, email) VALUES (?, ?)'

    db.query(sql, [nome, email], (err, result) => {
        if (err) return res.result(500).json({erro: err.message})
        res.status(201).json({id: result.insertId, nome, email})
    })
})

//endpoint de listar usuarios
app.get('/')

app.listen(3000, () => console.log('API rodando na porta 3000'))