class ProductPage {

    constructor(page) {

        this.page = page;

        //Navigation
        this.mainMenu = page.getByRole("navigation", { name: "Main menu" });

        //Product Listing
        this.productTile = page.locator(".product-tile");
        this.productTileImage = page.locator(".product-tile__media-container");
        this.productTileName = page.locator(".product-tile__name");

        //Product Details
        this.productName = page.locator("h1");
        this.productPrice = page.locator(".price").first();
        this.productDescription = page.locator("[data-product-component='long-description']");

        //Gallery
        this.galleryButton = page.locator(".product-gallery__button");
        this.galleryGrid = page.locator(".product-gallery-grid--pdp");
        this.galleryImages = page.locator(".product-gallery-grid--pdp button");

        //Zoom
        this.zoomModal = page.locator("#modal-productZoom");
        this.zoomImage = page.locator(".product-zoom__item img");
        this.zoomInButton = page.locator("[data-zoom-in]");
        this.zoomOutButton = page.locator("[data-zoom-out]");

        //Color
        this.colorButtons = page.locator("button[data-attr='color']");
        this.colorSelector = page.getByRole("button", { name: /Color:/ });

        //Size
        this.sizePicker = page.locator(".pdp_sizepicker");
        this.selectableSizes = page.locator(".selectable.product-attribute__sizepicker");
        this.unSelectableSizes = page.locator(".unselectable.product-attribute__sizepicker");

        //Cart
        this.addToBagButton = page.locator("[data-product-component='add-button']");
        this.miniCart = page.locator("#minicart-link-desktop");

        //Recommendations
        this.recommendationHeader = page.getByText("we’re cute too");
        this.recommendationProducts = page.locator("section.product-list > div > div");

        //Wishlist
        this.accountFlyoutTrigger = page.locator("#accountFlyoutTriggerDesktop");
        this.favoritesLink = page.getByRole("link", { name: "favorites" });
        this.favoriteProducts = page.locator("div.product-line-item__main");
    }


    //Navigation
    dressesMenu() {
        return this.mainMenu.getByRole("menuitem").getByRole("link").nth(2);
    }

    jeansMenu() {
        return this.mainMenu.getByRole("menuitem").getByRole("link").nth(4);
    }


    //Product Listing
    productImage(index = 0) {
        return this.productTileImage.nth(index);
    }

    productCard(productName) {
        return this.productTile.filter({hasText: productName}).first();
    }

    productLink(productName) {
        return this.page.locator(".product-tile__name").filter({ hasText: productName }).first();
    }


    //Product Details
    colorButton(color) {
        return this.page.getByRole("button", {name: `Color: ${color}`});
    }

    sizeButton(size) {
        return this.page.locator(`[data-title='Size: ${size}']`);
    }


    //Cart
    miniCartProduct(productName) {
        return this.page.getByRole("link", {name: productName}).last();
    }


    //Wishlist
    favoriteProduct(productName) {
        return this.favoriteProducts.locator("div.product-line-item__header").filter({ hasText: productName });
    }

    wishlistButton(productCard) {
        return productCard.locator('[data-product-component="wishlist"], ' + '[data-action="wishlist"], ' + 'button[aria-label*="favorite"], ' + 'button[aria-label*="wishlist"]').first();
    }


    //Product Tile (Hover)
    quickAddButton(size) {
        return this.page.locator(`[data-attr-type='quickAdd'][aria-label="${size}"]:not(.unselectable):not(.waitlist)`);
    }

    moreColorsButton(productCard) {
        return productCard.locator(".product-tile__colors-counter").first();
    }

    productTileColor(productCard, colorName) {
        return productCard.locator(`a.product-tile__swatch[title="${colorName}"]`);
    }
}

module.exports = { ProductPage };