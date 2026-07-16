const { expect } = require("@playwright/test");
const { ProductListingPage } = require("../pages/ProductListingPage");

class ProductListingActions {

    constructor(page) {
        this.productListingPage = new ProductListingPage(page);
        this.page = page;
    }

    async openJeansCategory() {

        await this.productListingPage.jeansMenu().click();
        await expect(this.productListingPage.productTileImage.first()).toBeVisible();
    }

    async applyFilter(filterType, sizeType, value) {

        if (await this.productListingPage.filterButton.isVisible()) {
            await this.productListingPage.filterButton.click();
        }

        switch (filterType.toLowerCase()) {

            case "size":

                await this.productListingPage.refinementHeader("size_filter").click();

                if (sizeType.toLowerCase() === "clothing") {

                    await this.productListingPage.refinementHeader("size_clothing").click();
                    await this.productListingPage.refinement(`Size_Clothing-${value}`).click();

                } else if (sizeType.toLowerCase() === "denim") {

                    await this.productListingPage.refinementHeader("size_denim").click();
                    await this.productListingPage.refinement(`Size_Denim-${value}`).click();

                } else {

                    throw new Error(`Invalid sizeType: ${sizeType}`);
                }

                break;

            case "wash":
                await this.productListingPage.refinementHeader("denim_wash").click();
                await this.productListingPage.refinement(`Wash-${value}`).click();
                break;

            case "rise":
                await this.productListingPage.refinementHeader("rise").click();
                await this.productListingPage.refinement(`Rise-${value}`).click();
                break;

            case "leg":
                await this.productListingPage.refinementHeader("leg").click();
                await this.productListingPage.refinement(`Leg-${value}`).click();
                break;

            case "fabric":
                await this.productListingPage.refinementHeader("fabric_type").click();
                await this.productListingPage.refinement(`Fabric-${value}`).click();
                break;

            case "ready to ship":
                await this.productListingPage.refinementHeader("readyToShip").click();
                await this.productListingPage.refinement("Ready to ship-Ships right away").click();
                break;

            case "sustainability":
                await this.productListingPage.refinementHeader("sustainability_filter").click();
                await this.productListingPage.refinement(`Sustainability-${value}`).click();
                break;

            default:
                throw new Error(`Invalid filter type: ${filterType}`);
        }

        await this.page.waitForTimeout(2000);

        await this.productListingPage.applyFilterButton.click();

        await expect(this.productListingPage.productTileImage.first()).toBeVisible();
    }

    async applyInStoreAvailabilityFilter(postalCode, radius) {

        if (await this.productListingPage.filterButton.isVisible()) {
            await this.productListingPage.filterButton.click();
        }

        await this.productListingPage.filterTitle.waitFor();

        await this.productListingPage.refinementHeader("in_store_availability").click();

        await this.productListingPage.storePostalCode.fill(postalCode);

        await this.productListingPage.radius.selectOption(radius);

        await this.productListingPage.checkStoresButton.click();

        await this.productListingPage.storeDistance.first().waitFor();

        let distances =
            await this.productListingPage.storeDistance.allTextContents();

        distances = distances
            .map(x => x.trim())
            .map(x => x.replace("miles", "").trim())
            .map(Number);

        const actual = [...new Set(distances)];
        const expected = [...actual].sort((a, b) => a - b);

        expect(actual).toEqual(expected);

        await this.productListingPage.storeCheckbox().click();

        await expect(this.productListingPage.applyFilterButton).toBeEnabled();

        await this.productListingPage.applyFilterButton.click();

        await expect(this.productListingPage.productTileImage.first()).toBeVisible();
    }

    async getVisibleProductNames() {

        let names = await this.productListingPage.productName.allTextContents();

        return names.map(name => name.trim()).slice(0, 10);
    }

    async removeAllFilters() {

        await this.productListingPage.filterButton.first().click();

        await this.productListingPage.resetFiltersButton.click();

        await expect(this.productListingPage.filterTitle).toContainText("filters (0)");

        await this.productListingPage.applyFilterButton.click();
    }

    async sortBy(sortType) {

        const map = {
            "best of": " default",
            "newest": "Newest",
            "priced high to low": "PricedHigh",
            "priced low to high": "PricedLow",
            "carbon savings": "Carbon savings"
        };

        const option = map[sortType.toLowerCase()];

        if (!option) {
            throw new Error(`Invalid sort type: ${sortType}`);
        }

        if (await this.productListingPage.sortButton.isVisible()) {
            await this.productListingPage.sortButton.click();
        }

        await this.productListingPage.sortDropdownTitle.waitFor();

        const sortOption =
            this.productListingPage.sortOption(option);

        if (await sortOption.count() > 0) {
            await sortOption.click();
        }

        await expect(this.productListingPage.productTileImage.first()).toBeVisible();

        await this.page.waitForTimeout(1000);
    }

    async getDisplayedProductCount() {

        let count = await this.productListingPage.productCount.textContent();

        return Number(count.trim().split(" ")[0]);
    }

    async loadAllProducts(productCountDisplayed) {

        const products = this.productListingPage.productTile;

        let loaded = await products.count();

        while (loaded < productCountDisplayed) {

            await products.last().scrollIntoViewIfNeeded();

            await this.page.waitForFunction(
                prev => document.querySelectorAll(".product-tile").length > prev,
                loaded
            );

            loaded = await products.count();
        }

        return loaded;
    }
}

module.exports = { ProductListingActions };