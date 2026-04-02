/// <reference types="cypress" />

describe('Authenticated User Flows', () => {
  const userEmail = Cypress.env('userEmail')
  const userPassword = Cypress.env('userPassword')

  describe('Regular user', () => {
    beforeEach(() => {
      cy.login(userEmail, userPassword)
    })

    it('logs in successfully and leaves sign in page', () => {
      cy.url().should('not.include', '/auth/signin')
    })

    it('can access profile page after login', () => {
      cy.visit('/profile')
      cy.url().should('include', '/profile')
      cy.contains(/profile|account|Regular User/i).should('be.visible')
    })

    it('can access checkout page after login', () => {
      cy.visit('/checkout')
      cy.url().should('include', '/checkout')
    })

    it('can browse products while logged in', () => {
      cy.visit('/products')
      cy.url().should('include', '/products')
      cy.contains('Loading products', { timeout: 10000 }).should('not.exist')
    })
  })
})
