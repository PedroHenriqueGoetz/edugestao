
describe('Lançamento de notas', () => {
  it('Deve tratar o erro HTTP 503', () => {

    cy.intercept('POST', '**/api/notas', {
      statusCode: 503,
      body: {
        mensagem: 'Serviço indisponível'
      }
    }).as('erroServidor');

    cy.visit('/notas');

    cy.get('#nota').type('8');
    cy.get('#salvar').click();

    cy.wait('@erroServidor')
      .its('response.statusCode')
      .should('eq', 503);

    cy.contains('Serviço indisponível')
      .should('be.visible');

    cy.get('#salvar')
      .should('be.enabled');
  });
});
