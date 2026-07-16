import {expect, test} from '@playwright/test';
const { CommonActions } = require('../utils/CommonActions');
const { LoginActions } = require('../utils/LoginActions');
const { ProductListingActions } = require('../utils/ProductListingActions');
const { CartActions } = require('../utils/CartActions');
const cart = require("../fixtures/cart.json");

// npx playwright test tests/cart.spec.js --headed --project ChromeBrowser

const actions  = new CommonActions();
const loginActions  = new LoginActions();
const productListingActions  = new ProductListingActions();
const cartActions  = new CartActions();

test.beforeEach(async ({ page }) => {

    await actions.launchApplication(page);
    await loginActions.login(page, users.validUser.email, users.validUser.password)
    await productListingActions.openJeansCategory(page)

})

test.describe("Shopping Cart", () => {

    //Validate view cart contents shows correct items added from PDP.
    test("Verify cart contents", async ({ page }) => {
  
        await cartActions.addProductToCartBasedOnName(page, cart.firstProduct.name, cart.firstProduct.size)
        await cartActions.verifyCartQuantity(page, cart.firstProduct.name, cart.firstProduct.quantity)
        await cartActions.closeMiniCart(page);

        await productListingActions.openJeansCategory(page)
        await cartActions.addProductToCartBasedOnName(page, cart.secondProduct.name, cart.secondProduct.size)
        await cartActions.verifyCartQuantity(page, cart.secondProduct.name, cart.secondProduct.quantity)
        await cartActions.closeMiniCart(page);

    })

        //Test update quantity of items in the cart.
    test("Verify update quantity of items in the cart", async ({ page }) => {

        await cartActions.addProductToCartBasedOnName(page, cart.firstProduct.name , cart.firstProduct.size)

        await cartActions.openMiniCart(page);
        await cartActions.ChangeQuantityInBag(page,'increase', cart.quantityUpdate.increaseTo, cart.firstProduct.name);
        await cartActions.ChangeQuantityInBag(page,'decrease', cart.quantityUpdate.decreaseTo, cart.firstProduct.name);

        await cartActions.verifyCartQuantity(page, cart.firstProduct.name, cart.firstProduct.updatedQuantity)

    })
    
        //Verify remove item functionality.
    test("Verify remove item functionality", async ({ page }) => {

        await cartActions.addProductToCartBasedOnName(page, cart.firstProduct.name , cart.firstProduct.size)
        
        await cartActions.openMiniCart(page); 

        await cartActions.RemoveItemFromBag(page, cart.firstProduct.name)
        //await cartActions.EmptyBag(page)

        await cartActions.verifyCartIsEmpty(page); 

    })



        //Total price updates correctly when items are added/removed or quantity changed.
    test("Verify price update functionality", async ({ page }) => {

        await cartActions.addProductToCartBasedOnName(page, cart.firstProduct.name , cart.firstProduct.size)
        await cartActions.openMiniCart(page);

        const TotalBillAmt = await cartActions.getDisplayedCartTotal(page);
        const TotalBillAmtCalculated = await cartActions.calculateCartTotal(page);

        await expect(TotalBillAmtCalculated).toEqual(TotalBillAmt)

    })
    
        // empty bag with User logged in 
    test.skip("Verify empty bag", async ({ page }) => {

        await cartActions.navigateToShoppingBag(page);
        await cartActions.EmptyBagLoggedIn_Validation(page);
    })

})