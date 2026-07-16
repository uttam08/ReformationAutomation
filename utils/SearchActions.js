const { expect } = require("@playwright/test");
const { SearchPage } = require("../pages/SearchPage");

class SearchActions {

    constructor(page) {

        this.page = page;
        this.searchPage = new SearchPage(page);
    }

    async search(keyword) {

        await this.searchPage.searchBox.fill(keyword);
        await this.searchPage.searchBox.press("Enter");
    }

    async verifySearchResults(expectedText) {

        await expect(this.searchPage.searchResultHeader).toContainText(expectedText);
    }

    async openProduct(index) {

        await this.searchPage.product(index).click();
    }

    async verifyProductName(expectedName) {

        await expect(this.searchPage.productTitle).toContainText(expectedName);
    }

    async openSearchUrl(keyword) {

        await this.page.goto(`/search?q=${keyword}`);

        await expect(this.searchPage.product(0)).toBeVisible();
    }
}

module.exports = { SearchActions };