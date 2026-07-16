class ProductListingPage {

    constructor(page) {

        this.page = page;

        this.mainMenu = page.getByRole("navigation", { name: "Main menu" });
        this.productTile = page.locator(".product-tile");
        this.productTileImage = page.locator(".product-tile__media-container");
        this.productName = page.locator(".product-tile__name");

        this.filterButton = page.locator('button:has-text("filter by"), button:has-text("all filters")');
        this.sortButton = page.locator('button:has-text("sort by"), button:has-text("sort")');

        this.filterTitle = page.locator(".refinement-bar__title");
        this.applyFilterButton = page.locator(".refinement-bar__footer-apply");

        this.productCount = page.locator(".refinement-bar__count");

        this.sortDropdownTitle = page.locator(".sort-dropdown__title");

        this.resetFiltersButton = page.getByRole("button", { name: "Reset, all refinements" });

        this.storePostalCode = page.locator("#store-postal-code");
        this.radius = page.locator("#radius");

        this.checkStoresButton = page.getByRole("button", { name: "check stores" });

        this.storeDistance = page.locator(".sts-store__distance");

        this.store = page.locator(".sts-store");
    }

    jeansMenu() {
        return this.mainMenu.getByRole("menuitem").getByRole("link").nth(4);
    }

    refinementHeader(name) {
        return this.page.locator(`[data-refinement-header='${name}']`);
    }

    refinement(id) {
        return this.page.locator(`[data-refinement-id='${id}']`);
    }

    sortOption(option) {
        return this.page.locator(
            `[data-sort-option-id='${option}']:not(.selected)`
        );
    }

    storeCheckbox(index = 0) {
        return this.store.nth(index).locator("div label");
    }
}

module.exports = { ProductListingPage };