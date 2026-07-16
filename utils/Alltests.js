import {expect, test} from '@playwright/test';

class Alltests {

    async registerNewAccount(page, emailID, password){

        await page.locator("#accountFlyoutTriggerDesktop").click()
        await expect(page.locator("#accountFlyout")).toHaveClass(/toggle--active/);

        await page.locator('#accountFlyout #sign-in-button').click();
        await expect(page.locator('#modal-auth')).toHaveClass(/modal-active/);

        await page.locator('a[href="#register"]').click();
        await expect(page.locator('[data-auth-component="register-tab-modal"]')).toHaveClass(/toggle--active/);

        await page.locator("#registration-form-email").fill(emailID)
        await page.locator("#registration-form-email-confirm").fill(emailID)

        await page.locator('[name="dwfrm_profile_login_password"]').fill(password);
        await page.locator('[name="dwfrm_profile_login_passwordconfirm"]').fill(password);

        await page.getByRole('button', { name: 'Create an account' }).click();

    }

    async login(page, emailID, password){

        await page.locator("#accountFlyoutTriggerDesktop").click()
        await expect(page.locator("#accountFlyout")).toHaveClass(/toggle--active/);

        await page.locator('#accountFlyout #sign-in-button').click();
        await expect(page.locator('#modal-auth')).toHaveClass(/modal-active/);

        const loginModal = page.locator('#modal-auth');
        await loginModal.locator("#login-form-email").fill(emailID);
        await loginModal.locator("#login-form-password").fill(password);
        await page.getByRole("button" , {name: "sign in"}).click()

    }

    async logout(page){

        await page.locator("#accountFlyoutTriggerDesktop").click()
        await page.getByRole("link" , {name: "my account"}).click()
        await page.locator("a[href='/logout']").filter({ visible: true }).click()
    }

    async addToFavourite(page, productName){

        let productCard = page.locator(".product-tile").filter({has: page.getByRole("link", { name: productName }).first()});
        await productCard.first().hover();
        await productCard.locator('[data-product-component="wishlist"], [data-action="wishlist"], button[aria-label*="favorite"], button[aria-label*="wishlist"]').first().click();
    }


    async applyFilter(page, filterType, sizeType, value) {

        switch (filterType.toLowerCase()) {

            case 'size':
                if(sizeType === "clothing")
                    {
                        await page.locator("[data-refinement-header='size_filter']").click();
                        await page.locator("[data-refinement-header='size_clothing']").click();
                        await page.locator(`[data-refinement-id='Size_Clothing-${value}']`).click();
                    }
                else if(sizeType === "denim")
                    {
                        await page.locator("[data-refinement-header='size_filter']").click();
                        await page.locator("[data-refinement-header='size_denim']").click()  
                        await page.locator(`[data-refinement-id='Size_Denim-${value}']`).click();
                    }
                else
                    {
                        throw new error(`Invalid sizeType: ${sizeType}`)
                    }
            break;

            case 'wash':
            await page.locator("[data-refinement-header='denim_wash']").click();
            await page.locator(`[data-refinement-id='Wash-${value}']`).click();
            break;

            case 'rise':
            await page.locator("[data-refinement-header='rise']").click();
            await page.locator(`[data-refinement-id='Rise-${value}']`).click();
            break;

            case 'leg':
            await page.locator("[data-refinement-header='leg']").click();
            await page.locator(`[data-refinement-id='Leg-${value}']`).click();
            break;

            case 'fabric':
            await page.locator("[data-refinement-header='fabric_type']").click();
            await page.locator(`[data-refinement-id='Fabric-${value}']`).click();
            break;

            case 'ready to ship':
            await page.locator("[data-refinement-header='readyToShip']").click();
            await page.locator(`[data-refinement-id='Ready to ship-Ships right away']`).click();
            break;

            case 'sustainability':
            await page.locator("[data-refinement-header='sustainability_filter']").click();
            await page.locator(`[data-refinement-id='Sustainability-${value}']`).click();
            break;

            default:
            throw new Error(`Invalid filter type: ${filterType}`);
        }
        await page.waitForTimeout(2000)
    }



    async applyInStoreAvailabilityFilter(page, PostalCode, Radius){
        
        await page.getByRole('button', { name: /in store availability/i }).click();
        await page.locator("#store-postal-code").fill(PostalCode);
        await page.locator("#radius").selectOption(Radius);

        await page.getByRole("Button", {name: 'check stores'}).click()
        await page.locator(".sts-store__distance").first().waitFor();
    }



    async sortBy(page,sortType){

        const map = {
            'best of': ' default',
            'newest': 'Newest',
            'priced high to low' : 'PricedHigh',
            'priced low to high' : 'PricedLow',
            'carbon savings' : 'Carbon savings'
        }

        let option = map[sortType.toLowerCase()]

        if(!option){
            throw new Error(`Invalid sort type: ${sortType}`);
        }

        let sortOption = await page.locator(`[data-sort-option-id='${option}']:not(.selected)`)

        if(await sortOption.count() > 0)
            {
                await sortOption.click()
            } 
    }

    async ChangeQuantityInBag(page, QtyOperation, UpdatedQuantity, ProductName){

        let numberOfProductsInCart = await page.locator('[class="line-item__info"]').count()
        let ProductInCart = await page.locator('[class="line-item__info"]').filter({hasText: ProductName})

        if(numberOfProductsInCart > 0){

            if(await ProductInCart.count() > 0){

                const quantityBox = ProductInCart.getByRole('textbox', { name: 'Quantity' });
                const currentQty = await quantityBox.inputValue();

                const diff = Math.abs(Number(UpdatedQuantity) - Number(currentQty));
                
                switch (QtyOperation.toLowerCase()) {

                        case 'increase':
                                for(let i=0; i< diff; i++){
                                    await page.waitForTimeout(2000)
                                    const incrementBtn = ProductInCart.getByRole('button', { name: 'increment.quantity' });
                                    await expect(incrementBtn).toBeVisible();
                                    const isDisabled = !(await incrementBtn.isEnabled()) || (await incrementBtn.getAttribute('class'))?.includes('disabled');
                                    if (isDisabled) {
                                        throw new Error(`Increment button is disabled`);
                                    }
                                    await incrementBtn.click({ force: true });
                                    await page.waitForTimeout(2000)                           
                                }
                        break;
                        
                        case 'decrease':                                            
                                for(let i=0; i< diff; i++){
                                    await page.waitForTimeout(2000)
                                    const decrementBtn = ProductInCart.getByRole('button', { name: 'decrement.quantity' });
                                    await expect(decrementBtn).toBeVisible();
                                    const isDisabled = !(await decrementBtn.isEnabled()) || (await decrementBtn.getAttribute('class'))?.includes('disabled');
                                    if (isDisabled) {
                                        throw new Error(`Decrement button is disabled`);
                                    }
                                    await decrementBtn.click({ force: true });
                                    await page.waitForTimeout(2000)                           
                                }
                        break;

                        default:
                        throw new Error(`Invalid QtyOperation: ${QtyOperation}`);
                }
            }
        } else {
            throw new Error("The Cart/bag is empty");
        }
    }


    async RemoveItemFromBag(page, ProductName){
        let ProductInCart = await page.locator('[class="line-item__info"]').filter({hasText: ProductName})
        await page.waitForTimeout(2000)
        let RemoveItemButton = await ProductInCart.locator('[data-line-item-component="remove-action"]')

        await expect(RemoveItemButton).toBeVisible();
        await RemoveItemButton.click()

        const modal = await page.locator('.window-modal__content:visible');
        await expect(modal).toBeVisible();

        await modal.locator('[data-line-item-component="remove-confirm-action"]').click();

    }


    async EmptyBag(page) {

        const cartItems = page.locator('.line-item__info');

        while (await cartItems.count() > 0) {
            const firstItem = cartItems.first();
            await page.waitForTimeout(2000)
            const removeBtn = await firstItem.locator('[data-line-item-component="remove-action"]');

            if (!(await removeBtn.isVisible())){
                break;
            }
            
            await removeBtn.click();

            const modal = await page.locator('.window-modal__content:visible');
            await expect(modal).toBeVisible();

            const confirmBtn = await modal.locator('[data-line-item-component="remove-confirm-action"]');
            await confirmBtn.click();

            await expect(firstItem).toBeHidden();
        }
    }


    async EmptyBagLoggedIn_Validation(page){

        const cartItems = page.locator(".cart__line-item");

        while (await cartItems.count() > 0) {

            const currentCount = await cartItems.count();

            await cartItems.first().getByRole("button", { name: /remove/i }).click();
            await page.locator("[data-line-item-component='remove-confirm-action']").first().click();
            await expect(cartItems).toHaveCount(currentCount - 1);

            await page.waitForTimeout(2000)
        }

        await expect(page.locator("h1")).toHaveText("Your bag (0)");
    }






    async ValidateCheckoutFieldSuccess(frame, inputId) {
        const group = frame.locator(`#${inputId}`).locator("xpath=ancestor::div[contains(@class,'form-group')]");
        await expect(group).toHaveClass(/has-success/);
    }





}
module.exports = {Alltests}
