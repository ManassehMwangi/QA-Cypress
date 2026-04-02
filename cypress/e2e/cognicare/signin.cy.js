/// <reference types="cypress" />

describe('Sign In Page', () => {
  beforeEach(() => {
    cy.visit('/auth/signin')
  })

  it('loads the sign in page', () => {
    cy.contains('Sign In').should('be.visible')
  })

  it('displays email and password fields', () => {
    cy.get('input[type="email"]').should('be.visible')
    cy.get('input[type="password"]').should('be.visible')
  })

  it('shows error on empty form submission', () => {
    cy.get('button[type="submit"]').click()
    cy.get('input[type="email"]').then(($el) => {
      expect($el[0].validationMessage).to.not.be.empty
    })
  })

  it('shows error on invalid credentials', () => {
    cy.get('input[type="email"]').type('invalid@test.com')
    cy.get('input[type="password"]').type('wrongpassword')
    cy.get('button[type="submit"]').click()
    cy.contains(/invalid|incorrect|error/i, { timeout: 6000 }).should('be.visible')
  })
})
