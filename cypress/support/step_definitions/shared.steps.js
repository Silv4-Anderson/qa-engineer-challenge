/**
 * Steps compartilhados entre features.
 * Importado automaticamente pelo cucumber-preprocessor.
 */
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

// ── Navegação genérica ────────────────────────────────────────────────────────

Given('acesso a URL {string}', (url) => {
  cy.visit(url);
});

When('clico no elemento com texto {string}', (text) => {
  cy.contains(text).click();
});

When('aguardo {int} milissegundos', (ms) => {
  // Uso criterioso — apenas quando necessário aguardar animações inevitáveis
  cy.wait(ms);
});

// ── Asserções genéricas ───────────────────────────────────────────────────────

Then('a URL deve conter {string}', (path) => {
  cy.url().should('include', path);
});

Then('devo ver o texto {string} na página', (text) => {
  cy.contains(text).should('be.visible');
});

Then('devo ver {int} item(s) listado(s)', (count) => {
  cy.get('[data-test="inventory-item"]').should('have.length', count);
});

// ── Screenshot ────────────────────────────────────────────────────────────────

Then('tiro um screenshot chamado {string}', (name) => {
  cy.screenshot(name, { capture: 'fullPage' });
});
