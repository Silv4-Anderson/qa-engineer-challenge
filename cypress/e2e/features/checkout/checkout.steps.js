import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('que estou autenticado como {string} com a senha {string}', (user, password) => {
  cy.visit('/', { onBeforeLoad(win) { win.onbeforeunload = null; } });
  cy.get('[data-test="username"]', { timeout: 15000 }).type(user);
  cy.get('[data-test="password"]').type(password);
  cy.get('[data-test="login-button"]').click();
  cy.url({ timeout: 15000 }).should('include', '/inventory');
});

Given('estou na pagina da loja', () => {
  cy.get('[data-test="inventory-list"]').should('be.visible');
});

Given('adiciono o produto {string} ao carrinho', (productName) => {
  const slug = productName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  cy.get(`[data-test="add-to-cart-${slug}"]`).click();
});

When('acesso o carrinho de compras', () => {
  cy.get('[data-test="shopping-cart-link"]').click();
  cy.url().should('include', '/cart.html');
});

When('clico em {string}', (text) => {
  // Mapeia textos para data-test attributes do SauceDemo
  const selectorMap = {
    'Checkout':  '[data-test="checkout"]',
    'Continue':  '[data-test="continue"]',
    'Finish':    '[data-test="finish"]',
  };
  const selector = selectorMap[text];
  if (selector) {
    cy.get(selector).click();
  } else {
    cy.contains('button, a', text).click();
  }
});

When('preencho o formulario de entrega com nome {string} sobrenome {string} e cep {string}', (first, last, zip) => {
  cy.get('[data-test="firstName"]').type(first);
  cy.get('[data-test="lastName"]').type(last);
  cy.get('[data-test="postalCode"]').type(zip);
});

When('clico em {string} sem preencher nada', (_text) => {
  cy.get('[data-test="continue"]').click();
});

When('preencho apenas o primeiro nome {string} e o cep {string}', (first, zip) => {
  cy.get('[data-test="firstName"]').type(first);
  cy.get('[data-test="postalCode"]').type(zip);
});

When('preencho nome {string} e sobrenome {string} sem cep', (first, last) => {
  cy.get('[data-test="firstName"]').type(first);
  cy.get('[data-test="lastName"]').type(last);
});

Then('devo ver o resumo do pedido com os produtos adicionados', () => {
  cy.url().should('include', '/checkout-step-two.html');
  cy.get('[data-test="inventory-item"]').should('have.length.greaterThan', 0);
});

Then('devo ver a mensagem de confirmacao {string}', (message) => {
  cy.url().should('include', '/checkout-complete.html');
  cy.get('[data-test="complete-header"]').should('contain.text', message);
});

Then('devo ver erro de campo obrigatorio', () => {
  cy.get('[data-test="error"]').should('be.visible');
});
