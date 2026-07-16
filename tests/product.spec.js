import { expect, test } from '@playwright/test';
const { CommonActions } = require('../utils/CommonActions');
const { ProductListingActions } = require('../utils/ProductListingActions');
const { ProductPageActions } = require('../utils/ProductPageActions');
const { ProductPage } = require("../pages/ProductPage");
const products = require("../fixtures/products.json");

// npx playwright test tests/product.spec.js --headed --project ChromeBrowser

const actions = new CommonActions();
const productListingActions = new ProductListingActions();
const productActions = new ProductPageActions();
const productPage

test.beforeEach(async ({ page }) => {
    productPage = new ProductPage(page);
    await actions.launchApplication(page);
});

test.describe("Product Page Tests", () => {

    test("Verify product image gallery is displayed", async ({ page }) => {

        await productActions.navigateToProductDetails(page);
        await productPage.galleryButton.nth(1).click();

        await expect(productPage.galleryGrid).toBeVisible();
        await expect(productPage.galleryImages).toHaveCount(products.productGallery.imageCount);

    });

    test("Verify product image zoom modal opens", async ({ page }) => {

        await productActions.navigateToProductDetails(page);
        await productPage.galleryButton.nth(1).click();

        await expect(productPage.zoomModal).toBeVisible();
        await expect(productPage.zoomModal).toHaveAttribute("data-modal-active", "true");

    });

    test("Verify product image zoom in and zoom out", async ({ page }) => {

        const productPage = new ProductPage(page);

        await productActions.navigateToProductDetails(page);
        await productPage.galleryButton.nth(1).click();
        await productActions.verifyImageZoom(page);

    });

    test("Verify product details: name, price, description, available sizes/colors.", async ({ page }) => {

        await productActions.navigateToProductDetails(page);
        await productActions.verifyProductName(page, products.productDetails.name);
        await productActions.verifyProductPrice(page, products.productDetails.price);
        await productActions.verifyProductDescription(page, products.productDetails.description);
        await productActions.verifyAvailableColors(page, products.productDetails.availableColorCount);
        await productActions.verifyAvailableSizes(page, products.productDetails.selectableSizeCount, products.productDetails.unselectableSizeCount);

    });

    test("Verify Add to bag : Without selecting size", async ({ page }) => {

        await productActions.navigateToProductDetails(page);
        await productActions.verifySizeSelectionRequired(page);

    });

    test("Verify Add to bag : With size & color", async ({ page }) => {

        await productActions.navigateToProductDetails(page);
        await productActions.selectProductColor(page, products.addToBag.color);
        await productActions.selectProductSize(page,products.addToBag.size);
        await productActions.addProductToBag(page);
        await productActions.verifyProductAddedToBag(page,products.addToBag.productName);

    });

    test("Verify product recommendations", async ({ page }) => {

        await productActions.navigateToProductDetails(page);
        await productActions.verifyProductRecommendations(page);

    });

    test("Verify product hover actions", async ({ page }) => {

        await productListingActions.openJeansCategory(page);

        const product = await productActions.getProductTile(page,products.hoverProduct.productName);
        await productActions.hoverProduct(page, product);
        await productActions.quickAddProduct(page,products.hoverProduct.quickAddSize);
        await productActions.selectProductTileColor(page,product,products.hoverProduct.color);

    });

    test.skip("Verify Add favourites", async ({ page }) => {

        await productActions.openDressesCategory(page);

        await productActions.addToFavourite(page,products.favorites.productName);
        await productActions.navigateToFavorites(page);
        await productActions.verifyProductInFavorites(page,products.favorites.productName);

    });

});