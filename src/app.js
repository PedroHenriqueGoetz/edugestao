const express = require('express');
const path = require('path');

const {
    calcularMedia,
    verificarSituacao
} = require('./gradeService');

const app = express();

app.use(express.json());

app.use(express.static(
    path.join(__dirname, '../public')
));

const alunos = [
    {
        id: 1,
        nome: 'Lucas Silva',
        frequenciaPercentual: 95
    },
    {
        id: 2,
        nome: 'Maria Santos',
        frequenciaPercentual: 85
    }
];

const registros = [];

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.get('/api/alunos/:id', (req, res) => {
    const aluno = alunos.find(
        a => a.id === Number(req.params.id)
    );

    if (!aluno) {
        return res.status(404).json({
            mensagem: 'Aluno não encontrado.'
        });
    }

    res.json(aluno);
});

app.post('/api/notas', (req, res) => {
    const { alunoId, nota1, nota2 } = req.body || {};

    const aluno = alunos.find(
        a => a.id === alunoId
    );

    if (!aluno) {
        return res.status(404).json({
            mensagem: 'Aluno não encontrado.'
        });
    }

    try {
        const media = calcularMedia(nota1, nota2);

        const resultado = {
            alunoId,
            nota1,
            nota2,
            media,
            situacao: verificarSituacao(media)
        };

        registros.push(resultado);

        res.status(201).json(resultado);

    } catch (erro) {
        res.status(400).json({
            mensagem: erro.message
        });
    }
});

app.get('/notas', (req, res) => {
    res.sendFile(
        path.join(__dirname, '../public/index.html')
    );
});

module.exports = app;