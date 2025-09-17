import { CatalogPage } from '../pages/catalog.page'
import { HomePage } from '../pages/home.page'

Cypress.Commands.add('selecionarCategoria', (nome) => {

  cy.contains('.top-menu a', nome, { matchCase: false, timeout: 10000 }).click()
})

Cypress.Commands.add('selecionarSubcategoria', (nome) => {

  cy.contains('.page a', nome, { matchCase: false, timeout: 10000 }).click()
})

Cypress.Commands.add('selecionarProduto', (nome) => {
  CatalogPage.productGrid()
    .should('be.visible')
    .contains('a', nome, { matchCase: false })
    .click()
})