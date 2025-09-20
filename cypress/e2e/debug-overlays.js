const Login = require("../support/login");

describe("Debug Overlapping Elements", () => {
  it("Debug: Find what's covering the password field", () => {
    const login = new Login();
    cy.visit("https://testathon.live");
    cy.wait(3000);

    // Check if password field exists
    cy.get("body").then(($body) => {
      if ($body.find("#password").length > 0) {
        cy.log("Password field found");

        // Get password field position and dimensions
        cy.get("#password").then(($passwordField) => {
          const rect = $passwordField[0].getBoundingClientRect();
          cy.log(
            `Password field position: x=${rect.x}, y=${rect.y}, width=${rect.width}, height=${rect.height}`
          );
        });

        // Check if password field is visible
        cy.get("#password").should("exist");

        // Try to identify what's covering it
        cy.get("#password").then(($el) => {
          const el = $el[0];
          const rect = el.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;

          // Find element at the center of password field
          const elementAtCenter = Cypress.$(
            document.elementFromPoint(centerX, centerY)
          );

          if (elementAtCenter.length > 0 && !elementAtCenter.is($el)) {
            cy.log("Element covering password field:", {
              tagName: elementAtCenter[0].tagName,
              id: elementAtCenter[0].id,
              className: elementAtCenter[0].className,
              textContent: elementAtCenter[0].textContent.trim(),
              outerHTML: elementAtCenter[0].outerHTML.substring(0, 200),
            });
          }
        });
      } else {
        cy.log("Password field not found");
      }
    });

    // Look for any elements containing "Accept"
    cy.get("body").then(($body) => {
      const acceptElements = $body.find('*:contains("Accept")');
      cy.log(`Found ${acceptElements.length} elements containing "Accept"`);

      acceptElements.each((index, element) => {
        cy.log(`Accept element ${index + 1}:`, {
          tagName: element.tagName,
          id: element.id,
          className: element.className,
          textContent: element.textContent.trim(),
          position: element.getBoundingClientRect(),
        });
      });
    });

    // Take screenshot for visual inspection
    cy.screenshot("password-field-coverage-debug");
  });

  it("Test: Handle overlays and try typing", () => {
    const login = new Login();
    login.visitLoginPage();

    // Try the updated method
    try {
      login.enterCredentials("testUser", "testPassword");
      cy.log("Successfully entered credentials with overlay handling");
    } catch (error) {
      cy.log("Error entering credentials:", error.message);
    }

    cy.screenshot("after-overlay-handling");
  });
});
