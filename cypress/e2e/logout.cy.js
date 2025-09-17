import loginData from '../fixtures/login.json'
import { HomePage } from '../support/pages/home.page'

describe('login', () => {

  beforeEach(() => {
    cy.acessarHome()
    const usuario = loginData.dadosLogin
    cy.preencherDadosLogin(usuario.email, usuario.password)
  })

  it("logout realizado com sucesso", () => {
     HomePage.logout().click()
    cy.validarUrl("https://demowebshop.tricentis.com/")
  })
})