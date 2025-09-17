import { LoginPage } from '../pages/login.page'

Cypress.Commands.add('preencherDadosLogin', (email, password) => {
  LoginPage.linkLogin().click()
  LoginPage.email().clear().type(email)
  LoginPage.password().clear().type(password)
  LoginPage.submit().click()
})

Cypress.Commands.add('validarLogin', (emailEsperado) => {
  cy.contaLogadaDeveSer(emailEsperado)
})

Cypress.Commands.add('validarMsgLoginInvalido', (msgEsperada) => {
  LoginPage.errorSpan().should('be.visible').and('contain.text', msgEsperada)
})

Cypress.Commands.add('validarMsgLoginUsuarioInvalido', (msgEsperada) => {
  LoginPage.errorItem().should('be.visible').and('contain.text', msgEsperada)
})

Cypress.Commands.add('validarObrigatoriedadeEmail', (msgEsperada) => {
  LoginPage.emailReq().should('be.visible').and('contain.text', msgEsperada)
})