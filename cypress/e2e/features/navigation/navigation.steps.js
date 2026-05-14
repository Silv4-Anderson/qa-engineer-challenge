import { When, Then } from '@badeball/cypress-cucumber-preprocessor';

When('clico no produto {string}', (name) => {
  cy.contains('[data-test="inventory-item-name"]', name).click();
});

When('clico em continuar comprando', () => {
  cy.get('[data-test="continue-shopping"]').click();
});

Then('a URL deve conter {string}', (path) => {
  cy.url().should('include', path);
});

Then('devo ver o nome do produto na pagina', () => {
  cy.get('[data-test="inventory-item-name"]').should('be.visible');
});
