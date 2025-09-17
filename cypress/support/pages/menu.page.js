export const menuPage = {
    mudarSenha: () => cy.get(':nth-child(7) > .inactive'),
    clicarMudarSenha: () => cy.get('.buttons > .button-1')
}
