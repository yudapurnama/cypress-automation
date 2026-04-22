describe('Checkout Flow Test', () => {

    beforeEach(() => {
        // Login before each test
        cy.visit('https://www.saucedemo.com')
        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()
    })

    it('should complete a purchase successfully', () => {
        // 1. Add the first item to the cart
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

        // 2. Verify the cart badge shows 1 item
        cy.get('.shopping_cart_badge').should('have.text', '1')

        // 3. Navigate to the cart
        cy.get('.shopping_cart_link').click()

        // 4. Click Checkout
        cy.get('[data-test="checkout"]').click()

        // 5. Fill in the checkout information
        cy.get('[data-test="firstName"]').type('Yuda')
        cy.get('[data-test="lastName"]').type('Purnama')
        cy.get('[data-test="postalCode"]').type('12345')

        // 6. Click Continue
        cy.get('[data-test="continue"]').click()

        // 7. Click Finish
        cy.get('[data-test="finish"]').click()

        // 8. Validate successful order message
        cy.get('.complete-header').should('be.visible')
            .and('have.text', 'Thank you for your order!')
    })
})
