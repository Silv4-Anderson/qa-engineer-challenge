/**
 * Page Object: Login Page
 * URL: https://www.saucedemo.com/
 */

class LoginPage {
  // ── Seletores ──────────────────────────────────────────────────────────────
  get usernameInput()   { return cy.get('[data-test="username"]'); }
  get passwordInput()   { return cy.get('[data-test="password"]'); }
  get loginButton()     { return cy.get('[data-test="login-button"]'); }
  get errorMessage()    { return cy.get('[data-test="error"]'); }
  get errorContainer()  { return cy.get('.error-message-container'); }

  // ── Ações ──────────────────────────────────────────────────────────────────

  /**
   * Navega para a página de login.
   */
  visit() {
    cy.visit('/');
    this.assertOnLoginPage();
    return this;
  }

  /**
   * Preenche o campo de usuário/email.
   * @param {string} username
   */
  fillUsername(username) {
    if (username) {
      this.usernameInput.clear().type(username);
    }
    return this;
  }

  /**
   * Preenche o campo de senha.
   * @param {string} password
   */
  fillPassword(password) {
    if (password) {
      this.passwordInput.clear().type(password);
    }
    return this;
  }

  /**
   * Clica no botão de login.
   */
  submit() {
    this.loginButton.click();
    return this;
  }

  /**
   * Realiza o fluxo completo de login.
   * @param {string} username
   * @param {string} password
   */
  login(username, password) {
    this.fillUsername(username);
    this.fillPassword(password);
    this.submit();
    return this;
  }

  // ── Asserções ──────────────────────────────────────────────────────────────

  assertOnLoginPage() {
    cy.url().should('include', '/');
    cy.get('[data-test="login-button"]').should('be.visible');
    return this;
  }

  assertErrorMessage(message) {
    this.errorMessage.should('be.visible').and('contain.text', message);
    return this;
  }

  assertStillOnLoginPage() {
    cy.url().should('not.include', '/inventory');
    this.loginButton.should('be.visible');
    return this;
  }

  assertFieldValidation(fieldName) {
    // SauceDemo usa um único container de erro
    this.errorMessage.should('be.visible');
    return this;
  }
}

export default new LoginPage();
