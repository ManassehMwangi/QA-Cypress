/// <reference types="cypress" />

describe('Products Page', () => {
  beforeEach(() => {
    cy.visit('/products')
  })

  it('loads the products page', () => {
    cy.contains('CogniCare').should('be.visible')
  })

  it('shows navigation links', () => {
    cy.contains('Home').should('be.visible')
    cy.contains('Study Documents').should('be.visible')
  })

  it('displays sign in and sign up options', () => {
    cy.contains('Sign In').should('be.visible')
    cy.contains('Sign Up').should('be.visible')
  })

  it('shows loading state then renders products', () => {
    cy.contains('Loading products', { timeout: 3000 }).should('exist')
    // wait for products to load
    cy.contains('Loading products', { timeout: 10000 }).should('not.exist')
  })

  it('navigates to sign in from products page', () => {
    cy.contains('Sign In').click()
    cy.url().should('include', '/auth/signin')
  })
})
