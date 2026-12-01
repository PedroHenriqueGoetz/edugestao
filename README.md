
# EduGestão Cloud

Projeto desenvolvido para a atividade prática de recuperação
sobre testes automatizados, integração e qualidade de software.

## Identificação

- Aluno: Pedro Henrique Goetz
- Turma: 63-2
- Disciplina: Banco de Dados
- Professor: Cândido Luciano de Farias

## Objetivo

Demonstrar a aplicação de testes automatizados e práticas
de qualidade em um sistema acadêmico de lançamento de notas.

## Tecnologias utilizadas

- HTML, CSS e JavaScript
- Node.js
- Express
- Jest
- Supertest
- Cypress
- OpenAPI
- GitHub Actions

## Funcionalidades

- Consulta de alunos e frequência.
- Lançamento de notas.
- Cálculo de média ponderada.
- Verificação de aprovação.
- Validação de dados.
- Tratamento de falhas na API.

## Regra de negócio

A primeira avaliação possui peso 4 e a segunda possui peso 6.
A média mínima para aprovação é 6,0.

Esses pesos foram adotados para a simulação do projeto.

## Instalação

    npm install

## Executar o sistema

    npm start

Acesse http://localhost:3004

## Testes unitários, integração e contrato

    npm test

## Testes E2E

Com o servidor iniciado em outro terminal:

    npm run cypress:open

Ou execute diretamente:

    npm run cypress:run

## Smoke test

Com o servidor iniciado:

    npm run smoke

## Qualidade de software

O projeto utiliza como referência os modelos ISO/IEC 25010
e ISO/IEC/IEEE 29148.

Os testes verificam o cálculo das médias, a comunicação entre
front-end e back-end, os contratos JSON e o tratamento de
erros HTTP 503.

## Limitações

O sistema é um protótipo educacional com dados fictícios
armazenados em memória.

Não utiliza banco de dados de produção.

Os requisitos de desempenho e usabilidade são metas propostas,
não resultados de testes de carga realizados.
