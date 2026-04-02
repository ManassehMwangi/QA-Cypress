/// <reference types="cypress" />

describe('Checkout Page', () => {
  it('redirects unauthenticated users to sign in', () => {
    cy.visit('/checkout')
    cy.url().should('include', '/auth/signin')
  })

  it('shows sign in prompt on checkout redirect', () => {
    cy.visit('/checkout')
    cy.contains('Sign In').should('be.visible')
  })
})
