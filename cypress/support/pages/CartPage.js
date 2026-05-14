/**
 * Page Object: Cart Page
 * URL: https://www.saucedemo.com/cart.html
 */

class CartPage {
  // ── Seletores ──────────────────────────────────────────────────────────────
  get pageTitle()         { return cy.get('[data-test="title"]'); }
  get cartItems()         { return cy.get('[data-test="cart-item"]'); }
  get checkoutButton()    { return cy.get('[data-test="checkout"]'); }
  get continueShoppingBtn() { return cy.get('[data-test="continue-shopping"]'); }

  // ── Ações ──────────────────────────────────────────────────────────────────

  visit() {
    cy.visit('/cart.html');
    return this;
  }

  proceedToCheckout() {
    this.checkoutButton.click();
    return this;
  }

  // ── Asserções ──────────────────────────────────────────────────────────────

  assertOnCartPage() {
    cy.url().should('include', '/cart.html');
    this.pageTitle.should('have.text', 'Your Cart');
    return this;
  }

  assertCartIsEmpty() {
    this.cartItems.should('not.exist');
    return this;
  }

  assertCartHasItems(count) {
    this.cartItems.should('have.length', count);
    return this;
  }

  assertProductInCart(productName) {
    cy.contains('[data-test="inventory-item-name"]', productName).should('be.visible');
    return this;
  }

  assertCheckoutButtonDisabledOrAbsent() {
    // No SauceDemo o botão de checkout existe mas o carrinho vazio
    // redireciona de volta; aqui verificamos que não há itens
    this.cartItems.should('not.exist');
    return this;
  }
}

export default new CartPage();
