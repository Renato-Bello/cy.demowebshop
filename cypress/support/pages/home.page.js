export const HomePage = {
  topMenu: () => cy.get('.top-menu'),
  headerAccount: () => cy.get('.header-links > ul > :nth-child(1) > .account'),
  logout: () => cy.get('.ico-logout'),
  menu: () => cy.get('.header-links > ul > :nth-child(1) > .account')
}