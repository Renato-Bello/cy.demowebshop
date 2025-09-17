import { HomePage } from '../pages/home.page'

Cypress.Commands.add('acessarHome', () => {
  cy.visit('/')
  cy.url().should('include', '/')
})

Cypress.Commands.add('validarUrl', (urlEsperada) => {
  cy.url().should('eq', urlEsperada)
})

Cypress.Commands.add('validarUrlContem', (pedaço) => {
  cy.url().should('include', pedaço)
})

Cypress.Commands.add('contaLogadaDeveSer', (email) => {
  HomePage.headerAccount()
    .should('be.visible')
    .and('have.text', email)
})

Cypress.Commands.add('acessarMenu', () => {
  HomePage.menu().click()
    
})