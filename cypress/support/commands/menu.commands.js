import { menuPage } from "../pages/menu.page"

Cypress.Commands.add('alterarSenha', (senhaAtual, novaSenha, confirmaNovaSenha) => {
    menuPage.mudarSenha().click()
    cy.get('[name="OldPassword"]').type(senhaAtual)
    cy.get('[name="NewPassword"]').type(novaSenha)
    cy.get('[name="ConfirmNewPassword"]').type(confirmaNovaSenha)
    menuPage.clicarMudarSenha().click()

})