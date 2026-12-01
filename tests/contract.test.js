
const request = require('supertest');
const Ajv = require('ajv');
const fs = require('fs');
const path = require('path');
const YAML = require('yaml');

const app = require('../src/app');

const contrato = YAML.parse(
    fs.readFileSync(
        path.join(__dirname, '../openapi.yaml'),
        'utf8'
    )
);

const ajv = new Ajv();

const validarAluno = ajv.compile(
    contrato.components.schemas.Aluno
);

const validarResultado = ajv.compile(
    contrato.components.schemas.Resultado
);

describe('Validação do contrato da API', () => {

    test('Resposta de aluno respeita o OpenAPI', async () => {
        const resposta = await request(app)
            .get('/api/alunos/1');

        expect(resposta.statusCode).toBe(200);

        expect(validarAluno(resposta.body)).toBe(true);
    });

    test('Detecta alteração indevida no nome do campo', () => {
        const alunoIncorreto = {
            id: 1,
            nome: 'Lucas Silva',
            taxaPresenca: 95
        };

        expect(validarAluno(alunoIncorreto)).toBe(false);
    });

    test('Detecta frequência com tipo incorreto', () => {
        const alunoIncorreto = {
            id: 1,
            nome: 'Lucas Silva',
            frequenciaPercentual: '95%'
        };

        expect(validarAluno(alunoIncorreto)).toBe(false);
    });

    test('Resultado das notas respeita o contrato', async () => {
        const resposta = await request(app)
            .post('/api/notas')
            .send({
                alunoId: 1,
                nota1: 8,
                nota2: 6
            });

        expect(resposta.statusCode).toBe(201);
        expect(validarResultado(resposta.body)).toBe(true);
    });

});
