
const BASE_URL = process.env.BASE_URL ||
    'http://localhost:3004';

async function executarSmokeTest() {

    try {
        const resposta = await fetch(
            `${BASE_URL}/api/health`,
            { signal: AbortSignal.timeout(5000) }
        );

        if (!resposta.ok) {
            throw new Error('Servidor indisponível.');
        }

        const dados = await resposta.json();

        if (dados.status !== 'ok') {
            throw new Error('Resposta inesperada.');
        }

        const pagina = await fetch(
            BASE_URL,
            { signal: AbortSignal.timeout(5000) }
        );

        if (!pagina.ok) {
            throw new Error('Interface indisponível.');
        }

        console.log('Servidor disponível.');
        console.log('Interface disponível.');
        console.log('Smoke test aprovado!');

    } catch (erro) {
        console.error('Smoke test falhou:', erro.message);
        process.exitCode = 1;
    }
}

executarSmokeTest();
