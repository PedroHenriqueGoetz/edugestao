
const {
    calcularMedia,
    verificarSituacao
} = require('../src/gradeService');

describe('Regra de cálculo de médias', () => {

    test('Calcula corretamente a média ponderada', () => {
        expect(calcularMedia(8, 6)).toBeCloseTo(6.8);
    });

    test('Verifica se os pesos não foram invertidos', () => {
        expect(calcularMedia(10, 0)).toBe(4);
        expect(calcularMedia(0, 10)).toBe(6);
    });

    test('Aprova aluno com média igual a 6', () => {
        expect(verificarSituacao(6)).toBe('Aprovado');
    });

    test('Reprova aluno com média abaixo de 6', () => {
        expect(verificarSituacao(5.9)).toBe('Reprovado');
    });

    test('Aceita notas nos limites 0 e 10', () => {
        expect(calcularMedia(0, 0)).toBe(0);
        expect(calcularMedia(10, 10)).toBe(10);
    });

    test('Rejeita notas negativas', () => {
        expect(() => calcularMedia(-1, 8)).toThrow();
    });

    test('Rejeita notas maiores que 10', () => {
        expect(() => calcularMedia(11, 8)).toThrow();
    });

    test('Rejeita campos vazios', () => {
        expect(() => calcularMedia(null, 8)).toThrow();
        expect(() => calcularMedia('', 8)).toThrow();
    });

    test('Rejeita formatos inválidos', () => {
        expect(() => calcularMedia('abc', 8)).toThrow();
    });

});
