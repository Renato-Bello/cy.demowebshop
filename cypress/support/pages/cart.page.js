export const CartPage = {
  table:             () => cy.get('table.cart'),
  removeCheckboxes:  () => CartPage.table().find('input[type="checkbox"].remove-from-cart, input[name^="removefromcart"]'),
  updateButton:      () => cy.contains('input[type="submit"], button', 'Update shopping cart'),
  summary:           () => cy.get('.order-summary-content'),
}