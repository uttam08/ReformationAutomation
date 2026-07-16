class NavigationPage {

    constructor(page) {

        this.page = page;

        this.menuLinks = page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link');

        this.pageHeading = page.locator(".search-results__header-top h1");

        this.logo = page.locator(".header__logo-container");
    }

    menuItem(index) {
        return this.menuLinks.nth(index);
    }
}

module.exports = { NavigationPage };