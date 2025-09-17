export const ProductPage = {
  root:          () => cy.get('.product-essential'),
  addToCartBtn:  () => ProductPage.root().find('input[value="Add to cart"], .add-to-cart-button'),
  attributesBox: () => ProductPage.root().find('.attributes, .overview'),
  errorBox:      () => cy.get('.bar-notification.error .content, .validation-summary-errors, .message-error'),
}