import { CartPage } from '../pages/cart.page'

Cypress.Commands.add('selecionarTodosProdutosDoCarrinho', () => {
  CartPage.removeCheckboxes().should('exist').check({ force: true })
})

Cypress.Commands.add('removerTodosDoCarrinho', () => {
  cy.selecionarTodosProdutosDoCarrinho()
  CartPage.updateButton().click()
})

Cypress.Commands.add('validarCarrinhoVazio', (msgEsperada = 'Your Shopping Cart is empty!') => {
  CartPage.summary()
    .should('be.visible')
    .and('contain.text', msgEsperada)
})

Cypress.Commands.add('validarProdutosAdicionadosCarrinho', (...nomes) => {
  cy.get('.page')
    .should('be.visible')
  nomes.forEach(n => {
    cy.get('.page').and('contain.text', n)
  })
})