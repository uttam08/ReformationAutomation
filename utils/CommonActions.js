const { expect } = require('@playwright/test');
const { HomePage } = require("../pages/HomePage");

class CommonActions {

    async launchApplication(page) {

        const homePage = new HomePage(page);

        await this.navigateToApplication(page);
        await this.handleLocalization(homePage);
        await this.verifyHomePageLoaded(homePage);
    }

    async navigateToApplication(page) {

        await page.goto("/");
    }

    async handleLocalization(homePage) {

        await homePage.localizationModal.waitFor();
        await expect(homePage.localizationModal).toHaveAttribute("data-modal-active", "true");

        const modalHeaderText = await homePage.localizationHeader.textContent();

        if (!modalHeaderText.includes("shopping in India.")) {

            await homePage.changeShippingCountry.click();
            await homePage.countryDropdown.selectOption("India");
            await homePage.currencyDropdown.selectOption("Indian Rupee");
            await homePage.saveAndCloseButton.click();

        } else {

            await homePage.shopNowButton.click();
        }
    }

    async verifyHomePageLoaded(homePage) {

        await expect(homePage.page).toHaveTitle(
            "Sustainable Women's Clothing and Accessories | Reformation"
        );

        await expect(homePage.mainMenuLinks).toHaveText([
            "new",
            "clothing",
            "dresses",
            "tops",
            "jeans",
            "sweaters",
            "weddings",
            "shoes",
            "accessories",
            "curated"
        ]);
    }
}

module.exports = { CommonActions };
