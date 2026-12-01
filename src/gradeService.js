function validarNota(nota) {
    if (
        typeof nota !== 'number' ||
        !Number.isFinite(nota) ||
        nota < 0 ||
        nota > 10
    ) {
        throw new Error('A nota deve estar entre 0 e 10.');
    }
}

function calcularMedia(nota1, nota2) {
    validarNota(nota1);
    validarNota(nota2);

    return (nota1 * 4 + nota2 * 6) / 10;
}

function verificarSituacao(media) {
    return media >= 6 ? 'Aprovado' : 'Reprovado';
}

module.exports = {
    validarNota,
    calcularMedia,
    verificarSituacao
};