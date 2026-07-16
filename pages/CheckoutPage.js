class CheckoutPage {

    constructor(page) {

        this.page = page;

        //Main Page
        this.miniCartLink = page.locator("#minicart-link-desktop");
        this.checkoutButton = page.locator("#minicart-checkout-button");
        this.checkoutContainer = page.locator("#Intrnl_CO_Container");

        //Checkout Frame
        this.checkoutFrame = page.frameLocator("#Intrnl_CO_Container");

        //Payment Frame
        this.paymentFrame = this.checkoutFrame.frameLocator("#secureWindow");
    }


    checkoutProduct(productName) {
        return this.checkoutFrame.getByRole("article", { name: productName });
    }

    checkoutProducts() {
        return this.checkoutFrame.getByRole("article");
    }

    productQuantity(productName) {
        return this.checkoutProduct(productName).locator(".product-qty");
    }


    //Shipping Address
    get addressName() {
        return this.checkoutFrame.locator("#CheckoutData_BillingAddressBookName");
    }

    get firstName() {
        return this.checkoutFrame.locator("#CheckoutData_BillingFirstName");
    }

    get lastName() {
        return this.checkoutFrame.locator("#CheckoutData_BillingLastName");
    }

    get address1() {
        return this.checkoutFrame.locator("#CheckoutData_BillingAddress1");
    }

    get address2() {
        return this.checkoutFrame.locator("#CheckoutData_BillingAddress2");
    }

    get city() {
        return this.checkoutFrame.locator("#BillingCity");
    }

    get zipCode() {
        return this.checkoutFrame.locator("#BillingZIP");
    }

    get phone() {
        return this.checkoutFrame.locator("#CheckoutData_BillingPhone");
    }

    get email() {
        return this.checkoutFrame.locator("#CheckoutData_Email");
    }

    get country() {
        return this.checkoutFrame.locator("#BillingCountryID");
    }


    //Shipping Validation
    validationMessage(id) {
        return this.checkoutFrame.locator(`#${id} + .invalid-feedback`);
    }

    zipValidationMessage() {
        return this.checkoutFrame.locator("#BillingZIP-error-message");
    }

    fieldGroup(inputId) {
        return this.checkoutFrame.locator(`#${inputId}`).locator("xpath=ancestor::div[contains(@class,'form-group')]");
    }


    //Payment
    get cardNumber() {
        return this.paymentFrame.locator("#cardNum");
    }

    get expiryMonth() {
        return this.paymentFrame.getByRole("combobox", {name: "Month"});
    }

    get expiryYear() {
        return this.paymentFrame.getByRole("combobox", {name: "Year"});
    }

    get cvv() {
        return this.paymentFrame.locator("#cvdNumber");
    }

    get cardNumberError() {
        return this.paymentFrame.locator("#cardNum-error-message");
    }

    selectedMonth() {
        return this.expiryMonth.locator("option:checked");
    }

    selectedYear() {
        return this.expiryYear.locator("option:checked");
    }
}

module.exports = { CheckoutPage };