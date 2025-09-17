export const LoginPage = {
  linkLogin:   () => cy.get('.ico-login'),
  email:       () => cy.get('[name="Email"]'),
  password:    () => cy.get('[name="Password"]'),
  submit:      () => cy.get('form > .buttons > .button-1'),
  errorSpan:   () => cy.get('.validation-summary-errors > span'),
  errorItem:   () => cy.get('.validation-summary-errors > ul > li'),
  emailReq:    () => cy.get('.field-validation-error > span')
}