const { expect } = require("@playwright/test");
const { NavigationPage } = require("../pages/NavigationPage");

class NavigationActions {

    constructor(page) {
        this.navigationPage = new NavigationPage(page);
        this.page = page;
    }

    async openMenu(index) {

        await this.navigationPage.menuItem(index).click();
    }

    async verifyHeading(expectedHeading) {

        await expect(this.navigationPage.pageHeading).toContainText(expectedHeading);
    }

    async openPage(url) {

        await this.page.goto(url);
    }

    async clickLogo() {

        await expect(this.navigationPage.logo).toBeVisible();
        await this.navigationPage.logo.click();
    }

    async verifyHomePage(home) {

        await expect(this.page).toHaveURL(home.url);
        await expect(this.page).toHaveTitle(home.title);
    }
}

module.exports = { NavigationActions };