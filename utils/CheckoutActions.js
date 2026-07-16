const { expect } = require("@playwright/test");
const { CheckoutPage } = require("../pages/CheckoutPage");

class CheckoutActions {

    constructor(page) {
        this.checkoutPage = new CheckoutPage(page);
    }

    async navigateToCheckout(page) {

        await this.checkoutPage.miniCartLink.click();

        await Promise.all([
            page.waitForURL(/checkout-begin/),
            this.checkoutPage.checkoutButton.click()
        ]);

        await expect(this.checkoutPage.checkoutContainer).toBeVisible({ timeout: 120000 });
    }

    async verifyCheckoutPage(productName, quantity) {

        await expect(this.checkoutPage.checkoutProducts()).toHaveCount(1);
        await expect(this.checkoutPage.checkoutProduct(productName)).toBeVisible();
        await expect(this.checkoutPage.productQuantity(productName)).toHaveText(quantity);
    }

    async fillShippingAddress(shipping) {

        await this.checkoutPage.addressName.fill(shipping.addressName);
        await this.checkoutPage.firstName.fill(shipping.firstName);
        await this.checkoutPage.lastName.fill(shipping.lastName);
        await this.checkoutPage.address1.fill(shipping.address1);
        await this.checkoutPage.address2.fill(shipping.address2);
        await this.checkoutPage.city.fill(shipping.city);
        await this.checkoutPage.zipCode.fill(shipping.zipCode);
        await this.checkoutPage.phone.fill(shipping.phone);
        await this.checkoutPage.phone.press("Tab");
    }

    async verifyRequiredFieldErrors(validation) {

        await expect(this.checkoutPage.firstName).toHaveClass(/input-validation-error/);
        await expect(this.checkoutPage.validationMessage("CheckoutData_BillingFirstName")).toHaveText(validation.firstName);

        await expect(this.checkoutPage.lastName).toHaveClass(/input-validation-error/);
        await expect(this.checkoutPage.validationMessage("CheckoutData_BillingLastName")).toHaveText(validation.lastName);

        await expect(this.checkoutPage.address1).toHaveClass(/input-validation-error/);
        await expect(this.checkoutPage.validationMessage("CheckoutData_BillingAddress1")).toHaveText(validation.address1);

        await expect(this.checkoutPage.city).toHaveClass(/input-validation-error/);
        await expect(this.checkoutPage.validationMessage("BillingCity")).toHaveText(validation.city);

        await expect(this.checkoutPage.zipCode).toHaveClass(/input-validation-error/);
        await expect(this.checkoutPage.zipValidationMessage()).toHaveText(validation.zipCode);

        await expect(this.checkoutPage.phone).toHaveClass(/input-validation-error/);
        await expect(this.checkoutPage.validationMessage("CheckoutData_BillingPhone")).toHaveText(validation.phone);
    }

    async validateCheckoutFieldSuccess(inputId) {

        await expect(this.checkoutPage.fieldGroup(inputId)).toHaveClass(/has-success/);
    }

    async verifyShippingFieldsAccepted() {

        await this.validateCheckoutFieldSuccess("CheckoutData_BillingFirstName");
        await this.validateCheckoutFieldSuccess("CheckoutData_BillingLastName");
        await this.validateCheckoutFieldSuccess("CheckoutData_BillingAddress1");
        await this.validateCheckoutFieldSuccess("BillingCity");
        await this.validateCheckoutFieldSuccess("BillingZIP");
        await this.validateCheckoutFieldSuccess("CheckoutData_BillingPhone");
    }

    async verifyEmail(expectedEmail) {

        const email = await this.checkoutPage.email.inputValue();
        expect(email).toBe(expectedEmail);
    }

    async verifySelectCountry(country) {

        await this.checkoutPage.country.selectOption({ label: country });
        await expect(this.checkoutPage.country.locator("option:checked")).toHaveText(country);
    }

    async fillCardDetails(payment) {

        await this.checkoutPage.cardNumber.fill(payment.cardNumber);

        await this.checkoutPage.expiryMonth.selectOption({label: payment.expiryMonth});

        await this.checkoutPage.expiryYear.selectOption({label: payment.expiryYear});

        await this.checkoutPage.cvv.fill(payment.cvv);
    }

    async verifyInvalidCardError(payment, validation) {

        await expect(this.checkoutPage.cardNumber).toHaveClass(/input-validation-error/);

        await expect(this.checkoutPage.cardNumberError).toHaveText(validation.invalidCard);

        await expect(this.checkoutPage.selectedMonth()).toHaveText(payment.expiryMonth);

        await expect(this.checkoutPage.selectedYear()).toHaveText(payment.expiryYear);
    }
}

module.exports = { CheckoutActions };