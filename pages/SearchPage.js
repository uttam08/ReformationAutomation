class SearchPage {

    constructor(page) {

        this.page = page;

        this.searchBox = page.locator("#siteSearchDesktop");

        this.searchResultHeader = page.locator("h1 p");

        this.productTiles = page.locator(".product-tile__media-container");

        this.productTitle = page.locator("h1");
    }

    product(index) {
        return this.productTiles.nth(index);
    }
}

module.exports = { SearchPage };