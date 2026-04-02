/// <reference types="cypress" />

describe('Profile Page', () => {
  it('redirects unauthenticated users to sign in', () => {
    cy.visit('/profile')
    cy.url().then((url) => {
      if (url.includes('/profile')) {
        cy.contains(/sign in|login/i).should('be.visible')
      } else {
        cy.url().should('include', '/auth/signin')
      }
    })
  })

  it('shows profile content for authenticated user', () => {
    cy.login(Cypress.env('userEmail'), Cypress.env('userPassword'))
    cy.visit('/profile')
    cy.url().should('include', '/profile')
    cy.contains(/profile|account|Regular User/i).should('be.visible')
  })
})
