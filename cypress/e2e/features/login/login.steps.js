import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('que estou na pagina de login', () => {
  cy.visit('/', {
    onBeforeLoad(win) {
      win.onbeforeunload = null;
    },
  });
  cy.get('[data-test="login-button"]', { timeout: 15000 }).should('be.visible');
});

When('preencho o campo de usuario com {string}', (username) => {
  cy.get('[data-test="username"]').clear().type(username);
});

When('preencho o campo de senha com {string}', (password) => {
  cy.get('[data-test="password"]').clear().type(password);
});

When('clico no botao de login', () => {
  cy.get('[data-test="login-button"]').click();
});

Then('devo ser redirecionado para o dashboard', () => {
  cy.url({ timeout: 15000 }).should('include', '/inventory');
  cy.get('[data-test="inventory-list"]').should('be.visible');
});

Then('devo ver a listagem de produtos', () => {
  cy.get('[data-test="inventory-item"]').should('have.length.greaterThan', 0);
});

Then('devo ver mensagem de erro de autenticacao', () => {
  cy.get('[data-test="error"]').should('be.visible');
});

Then('devo permanecer na pagina de login', () => {
  cy.url().should('not.include', '/inventory');
  cy.get('[data-test="login-button"]').should('be.visible');
});
