/**
 * Page Object: Inventory Page (Dashboard / Loja)
 * URL: https://www.saucedemo.com/inventory.html
 */

class InventoryPage {
  // ── Seletores ──────────────────────────────────────────────────────────────
  get pageTitle()         { return cy.get('[data-test="title"]'); }
  get productList()       { return cy.get('[data-test="inventory-list"]'); }
  get cartBadge()         { return cy.get('[data-test="shopping-cart-badge"]'); }
  get cartIcon()          { return cy.get('[data-test="shopping-cart-link"]'); }
  get menuButton()        { return cy.get('#react-burger-menu-btn'); }
  get logoutLink()        { return cy.get('[data-test="logout-sidebar-link"]'); }
  get headerTitle()       { return cy.get('.app_logo'); }

  // ── Seletores dinâmicos ────────────────────────────────────────────────────

  /**
   * Retorna o botão "Add to cart" de um produto pelo nome.
   * @param {string} productName
   */
  addToCartButton(productName) {
    const testId = `add-to-cart-${productName
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')}`;
    return cy.get(`[data-test="${testId}"]`);
  }

  /**
   * Retorna o card de um produto pelo nome.
   * @param {string} productName
   */
  productCard(productName) {
    return cy.contains('[data-test="inventory-item-name"]', productName)
      .closest('.inventory_item');
  }

  // ── Ações ──────────────────────────────────────────────────────────────────

  visit() {
    cy.visit('/inventory.html');
    return this;
  }

  /**
   * Adiciona um produto ao carrinho pelo nome.
   * @param {string} productName
   */
  addProductToCart(productName) {
    this.addToCartButton(productName).click();
    return this;
  }

  navigateToCart() {
    this.cartIcon.click();
    return this;
  }

  logout() {
    this.menuButton.click();
    this.logoutLink.click();
    return this;
  }

  // ── Asserções ──────────────────────────────────────────────────────────────

  assertOnInventoryPage() {
    cy.url().should('include', '/inventory');
    this.pageTitle.should('have.text', 'Products');
    return this;
  }

  assertWelcomeMessage(text) {
    this.headerTitle.should('contain.text', text);
    return this;
  }

  assertProductListVisible() {
    this.productList.should('be.visible');
    cy.get('[data-test="inventory-item"]').should('have.length.greaterThan', 0);
    return this;
  }

  assertCartCount(count) {
    if (count === 0) {
      this.cartBadge.should('not.exist');
    } else {
      this.cartBadge.should('have.text', String(count));
    }
    return this;
  }
}

export default new InventoryPage();
