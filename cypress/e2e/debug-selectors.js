const Login = require("../support/login");

describe("Debug Selectors", () => {
  it("Debug: Find available elements on the page", () => {
    const login = new Login();
    login.visitLoginPage();

    // Log page title and URL
    cy.title().then((title) => {
      cy.log("Page Title:", title);
    });

    cy.url().then((url) => {
      cy.log("Current URL:", url);
    });

    // Find all buttons
    cy.get("button").then(($buttons) => {
      cy.log(`Found ${$buttons.length} buttons:`);
      $buttons.each((index, button) => {
        cy.log(
          `Button ${index + 1}: ID="${button.id}", Class="${
            button.className
          }", Text="${button.textContent.trim()}"`
        );
      });
    });

    // Find all links
    cy.get("a").then(($links) => {
      cy.log(`Found ${$links.length} links:`);
      $links.each((index, link) => {
        cy.log(
          `Link ${index + 1}: ID="${link.id}", Class="${
            link.className
          }", Text="${link.textContent.trim()}", Href="${link.href}"`
        );
      });
    });

    // Find all input fields
    cy.get("input").then(($inputs) => {
      cy.log(`Found ${$inputs.length} input fields:`);
      $inputs.each((index, input) => {
        cy.log(
          `Input ${index + 1}: ID="${input.id}", Name="${input.name}", Type="${
            input.type
          }", Placeholder="${input.placeholder}"`
        );
      });
    });

    // Look for text containing "sign" or "login"
    cy.get("body").then(($body) => {
      const text = $body.text();
      if (text.toLowerCase().includes("sign")) {
        cy.log('Page contains "sign" text');
      }
      if (text.toLowerCase().includes("login")) {
        cy.log('Page contains "login" text');
      }
    });

    // Take a screenshot for visual debugging
    cy.screenshot("debug-page-elements");
  });
});
