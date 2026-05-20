describe('Swag Labs Critical Test Cases', () => {

  // Test Case 1:
  it('TC_001: Should login successfully with valid credentials', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });

  // Test Case 2:
  it('TC_002: Should add a product to the cart successfully', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_badge').should('have.text', '1');
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('be.visible');
  });

  // Test Case 3:
  it('TC_003: Should fail to add some items to cart for (problem_user) due to system bug', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('problem_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    const allProducts = [
      'add-to-cart-sauce-labs-backpack',
      'add-to-cart-sauce-labs-bike-light',
      'add-to-cart-sauce-labs-bolt-t-shirt',
      'add-to-cart-sauce-labs-fleece-jacket',
      'add-to-cart-sauce-labs-onesie',
      'add-to-cart-test.allthethings()-t-shirt-(red)'
    ];

    allProducts.forEach((productName, index) => {
      cy.get(`[data-test="${productName}"]`).click();
      const expectedCartCount = (index + 1).toString();
      cy.get('.shopping_cart_badge').should('have.text', expectedCartCount);
    });
  });

});