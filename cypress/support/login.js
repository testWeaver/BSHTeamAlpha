class Login {
  constructor() {
    this.baseUrl = "https://testathon.live";
    this.credentials = {
      username: "demoUser",
      password: "testisfun99",
    };
  }

  visitLoginPage() {
    cy.visit(this.baseUrl);
    return this;
  }

  clickSignInButton() {
    cy.get("#Sign In").click();
    return this;
  }

  enterCredentials(
    username = this.credentials.username,
    password = this.credentials.password
  ) {
    cy.get("#username").type(username);
    cy.get("#password").type(password);
    return this;
  }

  submitLogin() {
    cy.get("button[type='submit']").click();
    return this;
  }

  performFullLogin(username, password) {
    this.visitLoginPage()
      .clickSignInButton()
      .enterCredentials(username, password)
      .submitLogin();
    return this;
  }
}

// Export the Login class
module.exports = Login;

// Example usage in tests:
// const Login = require('../support/login');
// const login = new Login();
// login.performFullLogin();
