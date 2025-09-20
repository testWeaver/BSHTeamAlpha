const Login = require("../support/login");

describe("Login Tests", () => {
  let login;

  beforeEach(() => {
    login = new Login();
    // Visit the login page before each test
    login.visitLoginPage();
  });

  it("Valid Login", () => {
    // Click on sign in button
    login.clickSignInButton();
    // Enter valid credentials
    login.enterCredentials("demoUser", "testisfun99");
    // Submit the form
    login.submitLogin();
    // Add assertions to verify successful login
    cy.url().should("include", "/dashboard");
    cy.get(".welcome-message").should("contain", "Welcome, demoUser");
  });

  it("Invalid Login", () => {
    // Click on sign in button
    login.clickSignInButton();
    // Enter invalid credentials
    login.enterCredentials("invalidUser", "invalidPassword");
    // Submit the form
    login.submitLogin();
    // Add assertions to verify failed login
    cy.get(".error-message").should("contain", "Invalid username or password");
  });

  it("Valid Login using performFullLogin method", () => {
    // Alternative approach using the convenience method
    login.performFullLogin("demoUser", "testisfun99");
    // Add assertions to verify successful login
    cy.url().should("include", "/dashboard");
    cy.get(".welcome-message").should("contain", "Welcome, demoUser");
  });
});
