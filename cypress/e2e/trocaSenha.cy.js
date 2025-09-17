import loginData from "../fixtures/login.json"
import { HomePage } from "../support/pages/home.page"

describe('login', () => {

  beforeEach(() => {
    cy.acessarHome()
    const usuario = loginData.dadosLogin
    cy.preencherDadosLogin(usuario.email, usuario.password)
  })

  it.only("adicionar proddutos no carrinho", () => {
    cy.acessarMenu()
    cy.alterarSenha("Renato12345", "Renato54321", "Renato54321")
    HomePage.logout().click()
    const usuario = { ...loginData.dadosLogin, password: "Renato54321" }
    cy.preencherDadosLogin(usuario.email, usuario.password)
    cy.acessarMenu()
    cy.alterarSenha("Renato54321", "Renato12345", "Renato12345")
    HomePage.logout().click()

  })
})