import {expect, test} from '@playwright/test';
const { CommonActions } = require('../utils/CommonActions');
const { LoginActions } = require('../utils/LoginActions');
const { ProductListingActions } = require('../utils/ProductListingActions');
const { CartActions } = require('../utils/CartActions');
const { CheckoutActions } = require('../utils/CheckoutActions');
const users = require("../fixtures/users.json");
const cart = require("../fixtures/cart.json");
const checkout = require("../fixtures/checkout.json");

// npx playwright test tests/checkout.spec.js --headed --project ChromeBrowser

const actions  = new CommonActions();
const loginActions  = new LoginActions();
const productListingActions  = new ProductListingActions();
const cartActions  = new CartActions();
const checkoutActions  = new CheckoutActions();

test.beforeEach(async ({ page }) => {

    await actions.launchApplication(page);
    await loginActions.login(page, users.validUser.email, users.validUser.password)
    await cartActions.navigateToShoppingBag(page)
    await cartActions.EmptyBagLoggedIn_Validation(page)
    await productListingActions.openJeansCategory(page);
    await cartActions.addProductToCartBasedOnName(page, cart.firstProduct.name, cart.firstProduct.size)
    await cartActions.closeMiniCart(page)
    await checkoutActions.navigateToCheckout(page);


})

test.describe("Checkout Page Tests", () => {

    //Proceed to checkout and validate navigation to the checkout page.
    test("Verify navigation to the checkout page.", async ({ page }) => {

        await checkoutActions.verifyCheckoutPage( page, checkout.product.name, checkout.product.quantity);
    })


        //Shipping details validation: Empty fields → show errors.
    test("Verify Shipping details validation: Empty fields", async ({ page }) => {

        const checkoutFrame = checkoutActions.getCheckoutFrame(page);
        await checkoutActions.fillShippingAddress(checkoutFrame, checkout.emptyShipping);

        await checkoutActions.verifyRequiredFieldErrors(checkoutFrame, checkout.validationMessages);
        await checkoutActions.verifyEmail(checkoutFrame, checkout.shipping.email);
        await checkoutActions.verifySelectCountry(checkoutFrame, checkout.shipping.country);

    })

        // Valid input → proceed.
    test("Verify Shipping details validation: Valid fields", async ({ page }) => {

        const checkoutFrame = checkoutActions.getCheckoutFrame(page);
        await checkoutActions.fillShippingAddress(checkoutFrame, checkout.shipping);

        await checkoutActions.verifyShippingFieldsAccepted(checkoutFrame);
        await checkoutActions.verifyEmail(checkoutFrame, checkout.shipping.email);
        await checkoutActions.verifySelectCountry(checkoutFrame, checkout.shipping.country);

    })

        //Payment tests: Incorrect card details → appropriate error.
    test("Verify Payment tests: Incorrect card details", async ({ page }) => {

        const checkoutFrame = checkoutActions.getCheckoutFrame(page);
        const paymentFrame = checkoutActions.getPaymentFrame(checkoutFrame);

        await checkoutActions.fillCardDetails(paymentFrame, checkout.payment);
        await checkoutActions.verifyInvalidCardError(paymentFrame, checkout.payment, checkout.validationMessages);

    })
})



