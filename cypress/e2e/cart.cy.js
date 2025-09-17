import loginData from '../fixtures/login.json'

describe('carrinho', () => {
  beforeEach(() => {
    cy.acessarHome()
    const usuario = loginData.dadosLogin
    cy.preencherDadosLogin(usuario.email, usuario.password)
    cy.validarLogin(usuario.email)
  })

  it('adiciona produtos no carrinho e valida os produtos', () => {
    cy.selecionarCategoria('COMPUTERS')
    cy.selecionarSubcategoria('Desktops')
    cy.selecionarProduto('Simple Computer')
    cy.adicionarProdutoAoCarrinho({
      processor: 'Slow',
    })
    cy.selecionarCategoria('JEWELRY')
    cy.selecionarProduto('Create Your Own Jewelry')
    cy.adicionarProdutoAoCarrinho({
      lengthCm: '17'
    })
    cy.visit('/cart')
    cy.validarProdutosAdicionadosCarrinho('Simple Computer', 'Create Your Own Jewelry')
  })

  it('remove todos os produtos do carrinho', () => {
    cy.visit('/cart')
    cy.selecionarTodosProdutosDoCarrinho()
    cy.contains('input[type="submit"], button', 'Update shopping cart').click()
    cy.validarCarrinhoVazio()
  })

  it('validar se produto não é adicionado no carrinho quando campo obrigatório não for preenchido', () => {
    cy.selecionarCategoria('COMPUTERS')
    cy.selecionarSubcategoria('Desktops')
    cy.selecionarProduto('Simple Computer')
    cy.clicarAddNoCarrinho()
    cy.validarMsgCampoObrigatorio('Please select Processor')
  })

})