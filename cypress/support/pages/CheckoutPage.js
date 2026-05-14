/**
 * Page Object: Checkout Pages
 * Step One: https://www.saucedemo.com/checkout-step-one.html
 * Step Two: https://www.saucedemo.com/checkout-step-two.html
 * Complete: https://www.saucedemo.com/checkout-complete.html
 */

class CheckoutPage {
  // ── Seletores – Step One (informações de entrega) ─────────────────────────
  get firstNameInput()   { return cy.get('[data-test="firstName"]'); }
  get lastNameInput()    { return cy.get('[data-test="lastName"]'); }
  get zipCodeInput()     { return cy.get('[data-test="postalCode"]'); }
  get continueButton()   { return cy.get('[data-test="continue"]'); }
  get cancelButton()     { return cy.get('[data-test="cancel"]'); }
  get errorMessage()     { return cy.get('[data-test="error"]'); }

  // ── Seletores – Step Two (overview) ───────────────────────────────────────
  get orderSummaryItems() { return cy.get('[data-test="inventory-item"]'); }
  get finishButton()      { return cy.get('[data-test="finish"]'); }
  get subtotalLabel()     { return cy.get('[data-test="subtotal-label"]'); }
  get taxLabel()          { return cy.get('[data-test="tax-label"]'); }
  get totalLabel()        { return cy.get('[data-test="total-label"]'); }

  // ── Seletores – Complete ───────────────────────────────────────────────────
  get confirmationHeader() { return cy.get('[data-test="complete-header"]'); }
  get confirmationText()   { return cy.get('[data-test="complete-text"]'); }
  get backHomeButton()     { return cy.get('[data-test="back-to-products"]'); }

  // ── Ações – Step One ──────────────────────────────────────────────────────

  /**
   * Preenche o formulário de informações de entrega.
   * @param {{ firstName: string, lastName: string, zipCode: string }} data
   */
  fillShippingInfo({ firstName = '', lastName = '', zipCode = '' } = {}) {
    if (firstName) this.firstNameInput.clear().type(firstName);
    if (lastName)  this.lastNameInput.clear().type(lastName);
    if (zipCode)   this.zipCodeInput.clear().type(zipCode);
    return this;
  }

  /**
   * Preenche o formulário a partir de uma tabela Gherkin (array de {key, value}).
   * @param {Array<{key: string, value: string}>} dataTable
   */
  fillShippingInfoFromTable(dataTable) {
    const map = {};
    dataTable.forEach(row => { map[row[0]] = row[1]; });
    return this.fillShippingInfo({
      firstName: map.firstName,
      lastName:  map.lastName,
      zipCode:   map.zipCode,
    });
  }

  clickContinue() {
    this.continueButton.click();
    return this;
  }

  clickFinish() {
    this.finishButton.click();
    return this;
  }

  // ── Asserções ──────────────────────────────────────────────────────────────

  assertOnStepOne() {
    cy.url().should('include', '/checkout-step-one.html');
    return this;
  }

  assertOnStepTwo() {
    cy.url().should('include', '/checkout-step-two.html');
    return this;
  }

  assertOnComplete() {
    cy.url().should('include', '/checkout-complete.html');
    return this;
  }

  assertErrorMessage(message) {
    this.errorMessage.should('be.visible').and('contain.text', message);
    return this;
  }

  assertConfirmationMessage(message) {
    this.confirmationHeader.should('be.visible').and('contain.text', message);
    return this;
  }

  assertOrderSummaryHasProducts() {
    this.orderSummaryItems.should('have.length.greaterThan', 0);
    return this;
  }

  assertOrderNumber() {
    // SauceDemo não exibe número de pedido dinâmico, mas exibe o texto de confirmação
    this.confirmationText.should('be.visible');
    return this;
  }
}

export default new CheckoutPage();
