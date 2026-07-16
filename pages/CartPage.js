class CartPage {

    constructor(page) {

        this.page = page;

        //Product Listing
        this.productTileNames = page.locator(".product-tile__name");
        this.sizePicker = page.locator(".pdp_sizepicker");
        this.addToBagButton = page.locator("[data-product-component='add-button']");

        //minicart
        this.miniCartLink = page.locator("#minicart-link-desktop");
        this.closeMiniCartButton = page.getByRole("button", {name: "Close shopping cart panel"});

        this.viewBagButton = page.locator("[data-mini-cart-component='view-bag']");

        this.cartItems = page.locator(".line-item__info");
        this.cartProductLinks = page.locator(".line-item__info a");

        this.emptyMessage = page.locator("[data-minicart-component='empty-message']");
        this.subTotal = page.locator(".sub-total");

        //Remove Item
        this.removeConfirmationModal = page.locator(".window-modal__content:visible");
        this.removeConfirmButton = page.locator("[data-line-item-component='remove-confirm-action']");

        //Shopping Bag
        this.shoppingBagItems = page.locator(".cart__line-item");
        this.shoppingBagHeading = page.locator("h1");

    }

    cartProduct(productName) {
        return this.cartItems.filter({ hasText: productName });
    }

    productTile(productName) {
        return this.productTileNames.filter({ hasText: productName }).first();
    }

    productSize(size) {
        return this.page.locator(`[data-title='Size: ${size}']`);
    }

    cartQuantity(productName) {
        return this.cartProduct(productName).locator('[data-product-component="qty"]');
    }

    quantityTextbox(productName) {
        return this.cartProduct(productName).getByRole("textbox", { name: "Quantity" });
    }

    incrementButton(productName) {
        return this.cartProduct(productName).getByRole("button", { name: "increment.quantity" });
    }

    decrementButton(productName) {
        return this.cartProduct(productName).getByRole("button", { name: "decrement.quantity" });
    }

    removeButton(productName) {
        return this.cartProduct(productName).locator('[data-line-item-component="remove-action"]');
    }

    cartProductPrice(productName) {
        return this.cartProduct(productName).locator('span[itemprop="price"]');
    }

    shoppingBagRemoveButton(index = 0) {
        return this.shoppingBagItems.nth(index).getByRole("button", { name: /remove/i });
    }

}

module.exports = { CartPage };