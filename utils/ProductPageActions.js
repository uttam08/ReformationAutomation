const { expect } = require("@playwright/test");
const { ProductPage } = require("../pages/ProductPage");

class ProductPageActions {

    constructor(page) {
        this.page = page;
        this.productPage = new ProductPage(page);
    }

    async navigateToProductDetails() {

        await this.productPage.dressesMenu().click();
        await this.productPage.productImage(1).click();
    }

    async openDressesCategory() {

        await this.productPage.dressesMenu().click();
    }

    async verifyImageZoom() {

        const normalImageDimensions = await this.productPage.zoomImage.boundingBox();

        await this.productPage.zoomInButton.click();

        const afterZoomInDimensions = await this.productPage.zoomImage.boundingBox();
        expect(afterZoomInDimensions.width).toBeGreaterThan(normalImageDimensions.width);

        await this.productPage.zoomOutButton.click();
        await this.page.waitForTimeout(1000);

        const afterZoomOutDimensions = await this.productPage.zoomImage.boundingBox();
        expect(afterZoomInDimensions.width).toBeGreaterThan(normalImageDimensions.width);

        expect(afterZoomOutDimensions.width).toBeLessThan(afterZoomInDimensions.width);
    }

    async verifyProductName(expectedProductName) {

        await expect(this.productPage.productName).toContainText(expectedProductName);
    }

    async verifyProductPrice(expectedPrice) {

        await expect(this.productPage.productPrice).toContainText(expectedPrice);
    }

    async verifyProductDescription(expectedDescription) {

        await expect(this.productPage.productDescription).toContainText(expectedDescription);
    }

    async verifyAvailableColors(expectedColorCount) {

        await expect(this.productPage.colorSelector).toHaveCount(expectedColorCount);
    }

    async verifyAvailableSizes(selectableCount, unselectableCount) {

        await this.productPage.sizePicker.click();

        await expect(this.productPage.selectableSizes).toHaveCount(selectableCount);
        await expect(this.productPage.unSelectableSizes).toHaveCount(unselectableCount);
    }

    async verifySizeSelectionRequired() {

        await expect(this.productPage.sizePickerLabel).toHaveAttribute("aria-expanded", "false");

        await this.productPage.addToBagButton.click();

        await expect(this.productPage.sizePickerLabel).toHaveAttribute("aria-expanded", "true");
        await expect(this.productPage.sizePicker).toHaveClass(/sizepicker-toggle--active/);
    }

    async selectProductColor(color) {

        if (await this.productPage.colorButtons.count() > 0) {
            await this.productPage.colorButton(color).click();
        }
    }

    async selectProductSize(size) {

        await this.productPage.sizePicker.click();
        await this.productPage.sizeButton(size).click();
    }

    async addProductToBag() {

        await this.productPage.addToBagButton.click();
    }

    async verifyProductAddedToBag(productName) {

        await expect(this.productPage.miniCart).toBeVisible();
        await expect(this.productPage.miniCartProduct(productName)).toBeVisible();
    }

    async verifyProductRecommendations() {

        await expect(this.productPage.recommendationHeader).toBeVisible();
        await expect(this.productPage.recommendationProducts.first()).toBeVisible();

        const recommendationCount = await this.productPage.recommendationProducts.count();

        expect(recommendationCount).toBeGreaterThan(0);
    }

    async addToFavourite(productName) {

    const productCard = this.productPage.productTile(productName);

    await productCard.hover();
    await this.productPage.wishlistButton(productCard).click();
}

    async navigateToFavorites() {

        await this.productPage.accountFlyoutTrigger.click();
        await this.productPage.favoritesLink.click();
    }

    async verifyProductInFavorites(expectedProductName) {

        await expect(this.productPage.favoriteProductName).toHaveText(expectedProductName);
    }

    async getProductTile(productName) {

        const product = this.productPage.productTile(productName);
        await product.scrollIntoViewIfNeeded();
        return product;
    }

    async hoverProduct(product) {

        await product.hover({ force: true });
    }

    async quickAddProduct(productSize) {

        const sizeButton = this.productPage.quickAddSize(productSize);

        await expect(sizeButton.first()).toBeVisible();

        if (await sizeButton.count() > 0) {
            await sizeButton.first().click();
        } else {
            throw new Error(`Size ${productSize} is not selectable`);
        }
    }

    async selectProductTileColor(product, colorName) {

        const moreColors = this.productPage.moreColors(product);

        await moreColors.waitFor();
        await moreColors.hover({ force: true });

        const color = this.productPage.productTileColor(product, colorName);

        await color.first().waitFor({ state: "visible" });
        await color.first().click();

        await product.hover({ force: true });
    }
}

module.exports = {ProductPageActions}