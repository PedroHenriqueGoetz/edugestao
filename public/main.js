
import {
    buscarAluno,
    salvarNotas
} from './apiService.js';

const form = document.querySelector('#formNotas');
const aluno = document.querySelector('#aluno');
const frequencia = document.querySelector('#frequencia');
const mensagem = document.querySelector('#mensagem');
const botao = document.querySelector('#salvar');
const media = document.querySelector('#media');
const situacao = document.querySelector('#situacao');

function exibirMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

async function carregarAluno() {
    frequencia.textContent = '--';
    media.textContent = '--';
    situacao.textContent = 'Aguardando lançamento';
    exibirMensagem('', '');

    try {
        const id = Number(aluno.value);
        const dados = await buscarAluno(id);

        if (Number(aluno.value) === id) {
            frequencia.textContent =
                `${dados.frequenciaPercentual}%`;
        }

    } catch (erro) {
        frequencia.textContent = 'Indisponível';
        exibirMensagem(erro.message, 'erro');
    }
}

aluno.addEventListener('change', carregarAluno);

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const valor1 = document.querySelector('#nota').value;
    const valor2 = document.querySelector('#nota2').value;

    if (valor1 === '' || valor2 === '') {
        exibirMensagem('Preencha todas as notas.', 'erro');
        return;
    }

    botao.disabled = true;
    aluno.disabled = true;
    botao.textContent = 'Salvando...';

    media.textContent = '--';
    situacao.textContent = 'Aguardando resultado';

    try {
        const resultado = await salvarNotas({
            alunoId: Number(aluno.value),
            nota1: Number(valor1),
            nota2: Number(valor2)
        });

        media.textContent = resultado.media.toFixed(2);
        situacao.textContent = resultado.situacao;

        exibirMensagem(
            'Notas salvas com sucesso!',
            'sucesso'
        );

    } catch (erro) {
        exibirMensagem(erro.message, 'erro');

    } finally {
        botao.disabled = false;
        aluno.disabled = false;
        botao.textContent = 'Salvar notas';
    }
});

carregarAluno();
