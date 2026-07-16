const { expect } = require("@playwright/test");
const { CartPage } = require("../pages/CartPage");

class CartActions {

    constructor(page) {
        this.page = page;
        this.cartPage = new CartPage(page);
    }

    async addProductToCartBasedOnName(productName, productSize) {

        await expect(this.cartPage.productTile(productName)).toBeVisible();

        await this.cartPage.productTile(productName).click();

        await this.cartPage.sizePicker.click();
        await this.cartPage.productSize(productSize).click();

        await expect(this.cartPage.addToBagButton).toBeVisible();

        await this.cartPage.addToBagButton.click();

        await this.page.waitForTimeout(4000);

        await expect(this.cartPage.cartProductLinks.filter({ hasText: productName })).toBeVisible();
    }

    async verifyCartQuantity(productName, expectedQuantity) {

        await expect(this.cartPage.cartQuantity(productName)).toHaveValue(expectedQuantity);
    }

    async openMiniCart() {

        await this.cartPage.miniCartLink.click();
    }

    async closeMiniCart() {

        await this.cartPage.closeMiniCartButton.click();
    }

    async ChangeQuantityInBag(QtyOperation, UpdatedQuantity, ProductName) {

        const numberOfProductsInCart = await this.cartPage.cartItems.count();

        if (numberOfProductsInCart === 0) {
            throw new Error("The Cart/bag is empty");
        }

        const product = this.cartPage.cartProduct(ProductName);

        if (await product.count() === 0) {
            throw new Error(`Product '${ProductName}' not found in cart`);
        }

        const quantityBox = this.cartPage.quantityTextbox(ProductName);
        const currentQty = await quantityBox.inputValue();

        const diff = Math.abs(Number(UpdatedQuantity) - Number(currentQty));

        switch (QtyOperation.toLowerCase()) {

            case "increase":

                for (let i = 0; i < diff; i++) {

                    await this.page.waitForTimeout(2000);

                    const incrementBtn = this.cartPage.incrementButton(ProductName);

                    await expect(incrementBtn).toBeVisible();

                    const isDisabled = !(await incrementBtn.isEnabled()) || (await incrementBtn.getAttribute("class"))?.includes("disabled");

                    if (isDisabled) {
                        throw new Error("Increment button is disabled");
                    }

                    await incrementBtn.click({ force: true });

                    await this.page.waitForTimeout(2000);
                }

                break;

            case "decrease":

                for (let i = 0; i < diff; i++) {

                    await this.page.waitForTimeout(2000);

                    const decrementBtn = this.cartPage.decrementButton(ProductName);

                    await expect(decrementBtn).toBeVisible();

                    const isDisabled = !(await decrementBtn.isEnabled()) ||(await decrementBtn.getAttribute("class"))?.includes("disabled");

                    if (isDisabled) {
                        throw new Error("Decrement button is disabled");
                    }

                    await decrementBtn.click({ force: true });

                    await this.page.waitForTimeout(2000);
                }

                break;

            default:
                throw new Error(`Invalid QtyOperation: ${QtyOperation}`);
        }
    }

    async RemoveItemFromBag(ProductName) {

        const removeButton = this.cartPage.removeButton(ProductName);

        await this.page.waitForTimeout(2000);

        await expect(removeButton).toBeVisible();

        await removeButton.click();

        await expect(this.cartPage.removeConfirmationModal).toBeVisible();

        await this.cartPage.removeConfirmButton.click();
    }

    async EmptyBag() {

        while (await this.cartPage.cartItems.count() > 0) {

            const firstItem = this.cartPage.cartItems.first();

            await this.page.waitForTimeout(2000);

            const removeBtn = firstItem.locator('[data-line-item-component="remove-action"]');

            if (!(await removeBtn.isVisible())) {
                break;
            }

            await removeBtn.click();

            await expect(this.cartPage.removeConfirmationModal).toBeVisible();

            await this.cartPage.removeConfirmButton.click();

            await expect(firstItem).toBeHidden();
        }
    }

    async verifyCartIsEmpty() {

        if (await this.cartPage.emptyMessage.count() > 0 && await this.cartPage.emptyMessage.isVisible()) {

            await expect(this.cartPage.emptyMessage).toBeVisible();

        } else {

            await expect(this.cartPage.cartItems).toHaveCount(0);
        }
    }

    async getDisplayedCartTotal() {

        return Number((await this.cartPage.subTotal.innerText()).replace(/[^\d.]/g, ""));
    }

    async calculateCartTotal() {

        let total = 0;

        const count = await this.cartPage.cartItems.count();

        for (let i = 0; i < count; i++) {

            const product = this.cartPage.cartItems.nth(i);

            const quantity = Number(await product.getByRole("textbox", { name: "Quantity" }).inputValue());

            const price = Number((await product.locator('span[itemprop="price"]').innerText()).replace(/[^\d.]/g, ""));

            total += quantity * price;
        }

        return total;
    }

    async navigateToShoppingBag() {

        await this.openMiniCart();
        await this.cartPage.viewBagButton.click();
    }

    async EmptyBagLoggedIn_Validation() {

        while (await this.cartPage.shoppingBagItems.count() > 0) {

            const currentCount = await this.cartPage.shoppingBagItems.count();

            await this.cartPage.shoppingBagRemoveButton().click();

            await this.cartPage.removeConfirmButton.click();

            await expect(this.cartPage.shoppingBagItems).toHaveCount(currentCount - 1);

            await this.page.waitForTimeout(2000);
        }

        await expect(this.cartPage.shoppingBagHeading).toHaveText("Your bag (0)");
    }
}

module.exports = { CartActions };