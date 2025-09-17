import loginData from '../fixtures/login.json'

describe('login', () => {
  beforeEach(() => {
    cy.acessarHome()
  })

  it('login realizado com sucesso', () => {
    const usuario = loginData.dadosLogin
    cy.preencherDadosLogin(usuario.email, usuario.password)
    cy.validarLogin(usuario.email)
  })

  it('login não realizado quando email estiver em branco', () => {
    cy.get('.ico-login').click()
    cy.get('[name="Password"]').type('Renato12345')
    cy.get('form > .buttons > .button-1').click()
    cy.validarMsgLoginInvalido('Login was unsuccessful. Please correct the errors and try again.')
    cy.validarMsgLoginUsuarioInvalido('No customer account found')
  })

  it('login não realizado quando email for inválido (formato)', () => {
    const usuario = { ...loginData.dadosLogin, email: 'rs-sdbhotmailcom' }
    cy.preencherDadosLogin(usuario.email, usuario.password)
    cy.validarObrigatoriedadeEmail('Please enter a valid email address.')
  })

  it('login não realizado quando senha estiver em branco', () => {
    cy.get('.ico-login').click()
    cy.get('[name="Email"]').type('rs-sdb@hotmail.com')
    cy.get('form > .buttons > .button-1').click()
    cy.validarMsgLoginInvalido('Login was unsuccessful. Please correct the errors and try again.')
    cy.validarMsgLoginUsuarioInvalido('The credentials provided are incorrect')
  })

  it('login não realizado quando senha for inválida', () => {
    const usuario = { ...loginData.dadosLogin, password: 'Renato123' }
    cy.preencherDadosLogin(usuario.email, usuario.password)
    cy.validarMsgLoginInvalido('Login was unsuccessful. Please correct the errors and try again.')
    cy.validarMsgLoginUsuarioInvalido('The credentials provided are incorrect')
  })

  it('login não realizado quando todos os dados estiverem em branco', () => {
    cy.get('.ico-login').click()
    cy.get('form > .buttons > .button-1').click()
    cy.validarMsgLoginInvalido('Login was unsuccessful. Please correct the errors and try again.')
    cy.validarMsgLoginUsuarioInvalido('No customer account found')
  })
})