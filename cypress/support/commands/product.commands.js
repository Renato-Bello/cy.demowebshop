import { ProductPage } from '../pages/product.page'


const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

Cypress.Commands.add('adicionarProdutoAoCarrinho', (prefs = {}) => {

  const escolherOpcao = (grupo, valor) => {
    if (!valor) return
    ProductPage.root()
      .find('dt label')
      .contains(new RegExp(esc(grupo), 'i'))
      .closest('dt')
      .next('dd')
      .find('label')
      .contains(new RegExp(`^${esc(valor)}`, 'i'))
      .click()
  }


  const preencherCampoTexto = (rotulo, valor) => {
    if (!valor) return
    ProductPage.root()
      .find('dt label')
      .contains(new RegExp(esc(rotulo), 'i'))
      .closest('dt')
      .next('dd')
      .find('input[type="text"]')
      .clear()
      .type(String(valor))
  }


  escolherOpcao('Processor', prefs.processor)
  escolherOpcao('RAM', prefs.ram)
  escolherOpcao('HDD', prefs.hdd)
  if (Array.isArray(prefs.software)) {
    prefs.software.forEach(s => escolherOpcao('Software', s))
  } else {
    escolherOpcao('Software', prefs.software)
  }
  preencherCampoTexto('Length', prefs.lengthCm)


  ProductPage.addToCartBtn().first().click()


  cy.get('body').then($body => {
    const msg = $body.find('.bar-notification.error .content, .validation-summary-errors, .message-error').text().trim()
    if (!msg) return

    if (msg.includes('Please select Processor')) {
      escolherOpcao('Processor', prefs.processor || 'Slow')
    }
    if (msg.includes('Please select RAM')) {
      escolherOpcao('RAM', prefs.ram || '2 GB')
    }
    if (msg.includes('Please select HDD')) {
      escolherOpcao('HDD', prefs.hdd || '320 GB')
    }
    if (msg.includes('Length in cm')) {
      preencherCampoTexto('Length', prefs.lengthCm || '17')
    }

    ProductPage.addToCartBtn().first().click()
  })
})
Cypress.Commands.add('clicarAddNoCarrinho', () => {
  ProductPage.root().should('be.visible')
  ProductPage.addToCartBtn().first().click()
})

Cypress.Commands.add('validarMsgCampoObrigatorio', (msgEsperada) => {
  cy.get('.content')
    .should('be.visible')
    .and('contain.text', msgEsperada)
})