// ── Comandos customizados ──────────────────────────────────────────────────────

/**
 * Realiza login programático via UI (mais rápido que via API).
 * Uso: cy.loginAs('standard_user', 'secret_sauce')
 */
Cypress.Commands.add('loginAs', (username, password) => {
  cy.session(
    [username, password],
    () => {
      cy.visit('/');
      cy.get('[data-test="username"]').type(username);
      cy.get('[data-test="password"]').type(password);
      cy.get('[data-test="login-button"]').click();
      cy.url().should('include', '/inventory');
    },
    {
      validate() {
        cy.visit('/inventory.html');
        cy.url().should('include', '/inventory');
      },
    }
  );
});

/**
 * Adiciona um produto ao carrinho pelo data-test do botão.
 * Uso: cy.addToCart('sauce-labs-backpack')
 */
Cypress.Commands.add('addToCart', (productSlug) => {
  cy.get(`[data-test="add-to-cart-${productSlug}"]`).click();
});

/**
 * Tira screenshot com nome descritivo.
 * Uso: cy.takeScreenshot('login-sucesso')
 */
Cypress.Commands.add('takeScreenshot', (name) => {
  cy.screenshot(name, { capture: 'fullPage' });
});

// ── Hooks globais ──────────────────────────────────────────────────────────────

beforeEach(() => {
  // Limpa cookies/localStorage entre testes para isolamento
  cy.clearCookies();
  cy.clearLocalStorage();
});
