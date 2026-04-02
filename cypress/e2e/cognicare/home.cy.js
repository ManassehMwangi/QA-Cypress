/// <reference types="cypress" />

describe('CogniCare Homepage', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('loads the homepage successfully', () => {
    cy.title().should('not.be.empty')
  })

  it('displays the hero section', () => {
    cy.contains('Study Materials').should('be.visible')
  })

  it('shows document categories', () => {
    cy.contains('Summaries').should('be.visible')
    cy.contains('Lecture Notes').should('be.visible')
    cy.contains('Practice Exams').should('be.visible')
  })

  it('displays platform stats', () => {
    cy.contains('50,000+').should('be.visible')
    cy.contains('15,000+').should('be.visible')
  })

  it('shows how it works section', () => {
    cy.contains('How CogniCare Works').should('be.visible')
  })
})
