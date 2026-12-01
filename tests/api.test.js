
const request = require('supertest');
const app = require('../src/app');

describe('Testes de integração da API', () => {

    test('Busca um aluno existente', async () => {
        const resposta = await request(app)
            .get('/api/alunos/1');

        expect(resposta.statusCode).toBe(200);
        expect(resposta.body.nome).toBe('Lucas Silva');
    });

    test('Retorna 404 para aluno inexistente', async () => {
        const resposta = await request(app)
            .get('/api/alunos/999');

        expect(resposta.statusCode).toBe(404);
    });

    test('Salva notas válidas', async () => {
        const resposta = await request(app)
            .post('/api/notas')
            .send({
                alunoId: 1,
                nota1: 8,
                nota2: 6
            });

        expect(resposta.statusCode).toBe(201);
        expect(resposta.body.media).toBeCloseTo(6.8);
        expect(resposta.body.situacao).toBe('Aprovado');
    });

    test.each([
        { nota1: -1, nota2: 8 },
        { nota1: 11, nota2: 8 },
        { nota1: null, nota2: 8 },
        { nota1: 'abc', nota2: 8 }
    ])('Rejeita notas inválidas: %j', async (notas) => {
        const resposta = await request(app)
            .post('/api/notas')
            .send({
                alunoId: 1,
                ...notas
            });

        expect(resposta.statusCode).toBe(400);
    });

    test('Rejeita lançamento para aluno inexistente', async () => {
        const resposta = await request(app)
            .post('/api/notas')
            .send({
                alunoId: 999,
                nota1: 8,
                nota2: 6
            });

        expect(resposta.statusCode).toBe(404);
    });

});
