/// <reference types="cypress" />

describe('Admin User Flows', () => {
  const adminEmail = Cypress.env('adminEmail')
  const adminPassword = Cypress.env('adminPassword')

  beforeEach(() => {
    cy.login(adminEmail, adminPassword)
  })

  it('logs in as admin successfully', () => {
    cy.url().should('not.include', '/auth/signin')
  })

  it('can access profile page', () => {
    cy.visit('/profile')
    cy.url().should('include', '/profile')
    cy.contains(/profile|account|Admin/i).should('be.visible')
  })

  it('can access products page', () => {
    cy.visit('/products')
    cy.contains('Loading products', { timeout: 10000 }).should('not.exist')
  })
})
