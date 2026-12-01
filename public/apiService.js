
async function requisicao(url, opcoes = {}) {
    let resposta;

    try {
        resposta = await fetch(url, opcoes);
    } catch {
        throw new Error(
            'Não foi possível conectar ao servidor.'
        );
    }

    if (resposta.status === 503) {
        throw new Error(
            'Serviço indisponível. Tente novamente mais tarde.'
        );
    }

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            dados.mensagem || 'Erro na requisição.'
        );
    }

    return dados;
}

export async function buscarAluno(id) {
    const aluno = await requisicao(`/api/alunos/${id}`);

    const frequencia = aluno.frequenciaPercentual;

    if (
        typeof frequencia !== 'number' ||
        !Number.isFinite(frequencia) ||
        frequencia < 0 ||
        frequencia > 100
    ) {
        throw new Error(
            'Resposta da API fora do contrato esperado.'
        );
    }

    return aluno;
}

export async function salvarNotas(dados) {
    const resultado = await requisicao('/api/notas', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dados)
    });

    if (
        !Number.isFinite(resultado.media) ||
        resultado.media < 0 ||
        resultado.media > 10 ||
        !['Aprovado', 'Reprovado'].includes(resultado.situacao)
    ) {
        throw new Error('Resultado fora do contrato esperado.');
    }

    return resultado;
}
