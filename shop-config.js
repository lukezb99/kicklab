// Kick Lab shop settings.
// Change these values to switch the whole site between purchasing states.
// Edit on GitHub: open this file, click the pencil, change a value, then "Commit changes".

window.KICKLAB_SHOP = {
  // Which purchasing state the site is in:
  //   'prelaunch' - waiting list only, no price, no checkout
  //   'preorder'  - price, quantity and "Pre-order now" button
  //   'live'      - price, quantity and "Buy now" button
  mode: 'prelaunch',

  // Set to true when stock runs out. Hides the buy button and shows a
  // "join the list for the next batch" sign-up instead.
  soldOut: false,

  // Retail price in pounds, e.g. 249 or 249.99. Leave as null until confirmed.
  price: null,

  // Optional short line next to the price, e.g. 'Inc. VAT' or 'Free UK delivery'.
  priceNote: '',

  // From Shopify, once the product exists there.
  // shopDomain: your store's address without https://, e.g. 'kicklab.myshopify.com'
  // variantId:  the Baller Box variant ID (a long number), e.g. '44012345678901'
  shopDomain: '',
  variantId: '',

  // Most units one customer can order at once.
  maxQuantity: 4,

  // Pre-orders: when you expect to dispatch, e.g. 'May 2027'.
  preorderShipDate: '',

  // Live sales: delivery promise, e.g. 'Dispatched within 2 working days'.
  deliveryEstimate: '',

  // Optional: units left to show "Only 12 left". Leave as null to hide.
  // 0 counts as sold out.
  stockLeft: null,

  // Keep the email sign-up visible under the pre-order button.
  waitlistDuringPreorder: true
};
