    const sqlite3 = require('sqlite3')
    const { open } = require('sqlite')

    // criar o banco
    const criarBanco = async () => {

        const db = await open({
            filename: './database.db',
            driver: sqlite3.Database
        })

        // Tabela pacientes
        await db.exec(`
            CREATE TABLE IF NOT EXISTS pacientes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT,
                idade INTEGER,
                endereco TEXT,
                responsavel TEXT,
                contato TEXT
            )
        `)

        // Tabela atendimentos
        await db.exec(`
            CREATE TABLE IF NOT EXISTS atendimentos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                paciente_id INTEGER,
                data TEXT,
                descricao TEXT
            )
        `)

        console.log('Banco pronto: pacientes e atendimentos criados!')

        // Verifica se já tem dados
        const checagem = await db.get(`SELECT COUNT(*) AS total FROM pacientes`)

        if (checagem.total === 0) {

            console.log('Inserindo dados iniciais...')

            await db.exec(`
                INSERT INTO pacientes (nome, idade, endereco, responsavel, contato) VALUES
                ('Maria da Silva', 80, 'Rua A', 'Ana Silva', '21999999999'),
                ('João Pereira', 75, 'Rua B', 'Carlos Pereira', '21988888888')
            `)

            await db.exec(`
                INSERT INTO atendimentos (paciente_id, data, descricao) VALUES
                (1, '2026-04-01', 'Banho e alimentação'),
                (1, '2026-04-02', 'Aplicação de medicação'),
                (2, '2026-04-01', 'Aferição de pressão')
            `)

            console.log('Dados iniciais inseridos!')
        } else {
            console.log(`Banco já possui ${checagem.total} pacientes`)
        }

        return db
    }

    module.exports = { criarBanco }