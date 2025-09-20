const Login = require("../support/login");

describe("Debug Form Structure", () => {
  it("Debug: Analyze username and password field structure", () => {
    const login = new Login();
    cy.visit("https://testathon.live");
    cy.wait(3000);

    // Analyze username field structure
    cy.get("#username").then(($usernameDiv) => {
      cy.log("Username field analysis:");
      cy.log("- Tag name:", $usernameDiv[0].tagName);
      cy.log("- Classes:", $usernameDiv[0].className);
      cy.log("- HTML:", $usernameDiv[0].outerHTML.substring(0, 300));

      // Check for input elements inside
      const inputs = $usernameDiv.find("input");
      cy.log("- Input elements inside:", inputs.length);

      if (inputs.length > 0) {
        inputs.each((index, input) => {
          cy.log(`  Input ${index + 1}:`, {
            type: input.type,
            name: input.name,
            placeholder: input.placeholder,
            id: input.id,
          });
        });
      }
    });

    // Analyze password field structure
    cy.get("#password").then(($passwordDiv) => {
      cy.log("Password field analysis:");
      cy.log("- Tag name:", $passwordDiv[0].tagName);
      cy.log("- Classes:", $passwordDiv[0].className);
      cy.log("- HTML:", $passwordDiv[0].outerHTML.substring(0, 300));

      // Check for input elements inside
      const inputs = $passwordDiv.find("input");
      cy.log("- Input elements inside:", inputs.length);

      if (inputs.length > 0) {
        inputs.each((index, input) => {
          cy.log(`  Input ${index + 1}:`, {
            type: input.type,
            name: input.name,
            placeholder: input.placeholder,
            id: input.id,
          });
        });
      }
    });

    // Look for all input elements on the page
    cy.get("input").then(($inputs) => {
      cy.log(`Found ${$inputs.length} input elements on the page:`);
      $inputs.each((index, input) => {
        cy.log(`Input ${index + 1}:`, {
          type: input.type,
          name: input.name,
          placeholder: input.placeholder,
          id: input.id,
          parentId: input.parentElement?.id,
          parentClass: input.parentElement?.className,
        });
      });
    });

    cy.screenshot("form-structure-analysis");
  });

  it("Test: Try different approaches to enter credentials", () => {
    const login = new Login();
    login.visitLoginPage();

    // Test the updated enterCredentials method
    login.enterCredentials("testUser", "testPassword");

    cy.screenshot("credentials-entry-test");
  });
});
