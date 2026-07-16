class HomePage {

    constructor(page) {

        this.page = page;

        //Localization Modal
        this.localizationModal = page.locator("#modal-ref-welcome");
        this.localizationHeader = page.locator("#modal-ref-welcome h3");

        this.changeShippingCountry = page.getByRole("link", {name: "Change your shipping country"});

        this.countryDropdown = page.locator("#gle_selectedCountry");
        this.currencyDropdown = page.locator("#gle_selectedCurrency");
        this.saveAndCloseButton = page.locator("input[data-key='SavenClose']");
        this.shopNowButton = page.getByRole("button", { name: "Shop Now" });

        //Home Page
        this.mainMenu = page.getByRole("navigation", { name: "Main menu" });
        this.mainMenuLinks = this.mainMenu.getByRole("menuitem").getByRole("link");
    }

}

module.exports = { HomePage };