    const express = require('express')
    const { criarBanco } = require('./database')
    const cors = require('cors')

    const app = express()

    app.use(express.json())
    app.use(cors())

    // Rota principal
    app.get('/', (req, res) => {
        res.send(`
            <body>
            <h1>CuidadoEmDia</h1>
            <h2>Gestão de Atendimento de Pacientes</h2>
            <p>Use o endpoint /pacientes</p>
            </body>
        `)
    })




    // Listar pacientes
    app.get('/pacientes', async (req, res) => {
        const db = await criarBanco()
        const pacientes = await db.all(`SELECT * FROM pacientes`)
        res.json(pacientes)
    })

    // Buscar por ID
    app.get('/pacientes/:id', async (req, res) => {
        const { id } = req.params
        const db = await criarBanco()

        const paciente = await db.all(
            `SELECT * FROM pacientes WHERE id = ?`,
            [id]
        )

        res.json(paciente)
    })

    // Criar paciente
    app.post('/pacientes', async (req, res) => {
        const { nome, idade, endereco, responsavel, contato } = req.body

        const db = await criarBanco()

        await db.run(`
            INSERT INTO pacientes (nome, idade, endereco, responsavel, contato)
            VALUES (?, ?, ?, ?, ?)
        `, [nome, idade, endereco, responsavel, contato])

        res.send(`Paciente ${nome} cadastrado com sucesso`)
    })


    

    // Listar atendimentos
    app.get('/atendimentos', async (req, res) => {
        const db = await criarBanco()
        const atendimentos = await db.all(`SELECT * FROM atendimentos`)
        res.json(atendimentos)
    })

    // Criar atendimento
    app.post('/atendimentos', async (req, res) => {
        const { paciente_id, data, descricao } = req.body

        const db = await criarBanco()

        await db.run(`
            INSERT INTO atendimentos (paciente_id, data, descricao)
            VALUES (?, ?, ?)
        `, [paciente_id, data, descricao])

        res.send(`Atendimento registrado para paciente ${paciente_id}`)
    })


    // Buscar atendimentos por paciente
    app.get('/pacientes/:id/atendimentos', async (req, res) => {
        const { id } = req.params
        const db = await criarBanco()

        const atendimentos = await db.all(
            `SELECT * FROM atendimentos WHERE paciente_id = ?`,
            [id]
        )

        res.json(atendimentos)
    })


   

    // Resumo completo do paciente
    app.get('/pacientes/:id/resumo', async (req, res) => {
        const { id } = req.params
        const db = await criarBanco()

        const paciente = await db.get(
            `SELECT * FROM pacientes WHERE id = ?`,
            [id]
        )

        const atendimentos = await db.all(
            `SELECT * FROM atendimentos WHERE paciente_id = ?`,
            [id]
        )

        res.json({
            paciente,
            atendimentos
        })
    })


    // Servidor
    const PORT = process.env.PORT || 3000

    app.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:${PORT}`)
    })