# Kiri10 by Simone

A partner storefront for Kiri10: hand-built HTML, CSS and JavaScript, no build step.

- `index.html`: the page. All copy is here.
- `assets/js/store.js`: `HOUSE` (partner name, optional discount code) and `PRODUCTS` (names, prices, Shopify variant ids).
- `assets/img/`: product stills generated in Higgsfield from the real Kiri10 packaging.

Checkout: the bag builds a Shopify cart link to kiri10.com (`/cart/<variant>:<qty>,...`) with the cart attribute `storefront=kiri10-by-simone` and UTM tags, so payment and fulfilment run through the real Kiri10 store and the order is credited to this house.

To make another house, copy the folder, change `HOUSE`, the lockup and the note, and deploy as `pitch-kiri10-by-<name>`.
