import {expect, test} from '@playwright/test';
const { Alltests } = require('../utils/Alltests');

//npx playwright test -g "EndToEndTests" --headed --project ChromeBrowser

// "Create a handoff summary for a new chat."
const alltests = new Alltests();

test("EndToEndTests" , async({page}) => {

    //test.setTimeout(120000);

    await page.goto("https://www.thereformation.com");

    expect(await page.title()).toBe("Sustainable Women's Clothing and Accessories | Reformation")

    await page.waitForSelector("#modal-ref-welcome")
    await expect(page.locator("#modal-ref-welcome")).toHaveAttribute("data-modal-active" , "true")

    let ModalHeaderText = await page.locator("#modal-ref-welcome h3").textContent()
    if(!ModalHeaderText.includes("shopping in India."))
    {
        await page.getByRole('link', { name: 'Change your shipping country' }).click();
        await page.locator("#gle_selectedCountry").selectOption("India")
        await page.locator("#gle_selectedCurrency").selectOption("Indian Rupee")
        await page.locator("input[data-key='SavenClose']").click()
    }
    else{
         await page.locator('button', {hasText : "Shop Now"}).click();
    }

    await expect(page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link')).toHaveText([
    'new','clothing','dresses','tops','jeans',
    'sweaters','weddings','shoes','accessories','curated'
    ]);


    ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //Account / Login Tests
    //User registration: Successful registration.
/*
    await alltests.registerNewAccount(page, "uttamraj08+0010@gmail.com", "1234567")

    await expect(page.locator("main .secondary-navigation__welcome").filter({ visible: true })).toHaveText("Oh hi,");
    await expect(page.locator("a[href='/logout']").filter({ visible: true })).toBeVisible();
*/

    //User registration: Mandatory fields validation. 
/*
    await alltests.registerNewAccount(page, " ", " ")

    await expect(page.locator("#registration-form-email")).toHaveClass(/is-invalid/);
    await expect(page.locator("#registration-form-email + .invalid-feedback")).toHaveText("This field is required.");

    await expect(page.locator("#registration-form-email-confirm")).toHaveClass(/is-invalid/);
    await expect(page.locator("#registration-form-email-confirm + .invalid-feedback")).toHaveText("This field is required.");

    await expect(page.locator('[name="dwfrm_profile_login_password"]')).toHaveClass(/is-invalid/);
    await expect(page.locator("[name='dwfrm_profile_login_password']  ~ .invalid-feedback")).toHaveText("Error - A minimum of 7 characters required");
    
    await expect(page.locator('[name="dwfrm_profile_login_passwordconfirm"]')).toHaveClass(/is-invalid/);
    await expect(page.locator("[name='dwfrm_profile_login_passwordconfirm'] + .invalid-feedback")).toHaveText("This field is required.");
*/

    //ACCOUNT ALREADY EXISTS ERROR
/*
    await alltests.registerNewAccount(page, "uttamraj08+0010@gmail.com", "1234567")

    await expect(page.locator("#registration-form-email")).toHaveClass(/is-invalid/);
    await expect(page.locator("#registration-form-email + .invalid-feedback")).toHaveText("This email is already associated with an account.");
*/



    //Successful login.
/*
    await alltests.login(page, "uttamraj08+0010@gmail.com", "1234567")

    await page.locator("#accountFlyoutTriggerDesktop").click()
    await expect(page.getByRole("link" , {name: "my account"})).toBeVisible()
*/

    
    
    //Login: Wrong credentials → error.
/*

    await alltests.login(page, "abc@abc.com", "123")
    await expect(page.locator("button[id='sign-in-button'] + .invalid-feedback")).toHaveText("Invalid login or password. Remember that password is case-sensitive.");
*/
    
    //Logout and verify session ends.
/*
    await alltests.logout(page)
    await page.locator("#accountFlyoutTriggerDesktop").click()
    await expect(page.locator('#accountFlyout #sign-in-button')).toBeVisible()
*/

    //Add favourites and validate
/*
    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(2).click()
    await alltests.addToFavourite(page, "Allissa Dress")

    await page.locator("#accountFlyoutTriggerDesktop").click()
    await page.getByRole("link" , {name: "favorites"}).click()
    let productsInFavorites = await page.locator("div[class='product-line-item__main']")
    let productNameInFavorite = await productsInFavorites.locator("div[class='product-line-item__header']").innerText()
    await expect(productNameInFavorite).toEqual("Allissa Dress")

*/

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    //Validate navigation menu links redirect to correct category pages
/*
    let expectedText = ['new','clothing','dresses','tops','jeans','sweaters','wedding and party dresses','shoes','accessories']

    for(let i=0; i< expectedText.length; i++)
    {
            await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(i).click()

            await expect(page.locator("//div[@class='search-results__header-top']/h1")).toContainText(expectedText[i])
    }

*/
/*
    //Validate the search bar functionality — search for a known product keyword and verify results.
    await page.locator("#siteSearchDesktop").fill("denim")
    await page.locator("#siteSearchDesktop").press("Enter")

    await expect(page.locator("h1 p")).toContainText('search results for "denim"')


    //Verify that clicking a product thumbnail loads the correct product detail page.

    await page.locator(".product-tile__media-container").nth(5).click()
    await expect(page.locator("h1")).toContainText('Khloe Low Rise Denim Skort')

    await page.goto("https://www.thereformation.com/search?q=denim");
    await expect(page.locator(".product-tile__media-container").first()).toBeVisible();

    await page.locator(".product-tile__media-container").first().click()
    await expect(page.locator("h1")).toContainText('Cary Low Rise Slouchy Wide Leg Jeans')
*/

    //Check logo click returns to the home page from other pages.
/*
    let pageURLs = ["https://www.thereformation.com/collections/vacation-time", "https://www.thereformation.com/accessories", "https://www.thereformation.com/shoes/best-of-shoes"]

    for(let i=0; i<pageURLs.length; i++)
    {
        await page.goto(pageURLs[i])
        await expect(page.locator(".header__logo-container")).toBeVisible();

        await page.locator(".header__logo-container").click()
        await expect(page).toHaveURL("https://www.thereformation.com/")
        await expect(page).toHaveTitle("Sustainable Women's Clothing and Accessories | Reformation")
    }

*/

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/*
    //Product Detail Page (PDP) Tests
    //Validate product image carousel and zoom functionality.

     await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(2).click()
     await page.locator(".product-tile__media-container").nth(1).click()

     await expect(page.locator(".product-gallery-grid--pdp")).toBeVisible();
     await expect(page.locator(".product-gallery-grid--pdp button")).toHaveCount(7); //No Of Photos in product page

     await page.locator(".product-gallery__button").nth(1).click()

     await expect(page.locator("#modal-productZoom")).toBeVisible();
     await expect(page.locator("#modal-productZoom")).toHaveAttribute("data-modal-active", "true");
    
     await expect(page.locator("button[class='product-zoom__btn']")).toBeVisible();

     const NormalImageDimensions = await page.locator('.product-zoom__item img').boundingBox();

     await page.locator('[data-zoom-in]').click()

     const AfterZoomInImageDimensions = await page.locator('.product-zoom__item img').boundingBox();

     expect(AfterZoomInImageDimensions.width).toBeGreaterThan(NormalImageDimensions.width)

     await page.locator('[data-zoom-out]').click()
     await page.waitForTimeout(2000)

     const AfterZoomOutImageDimensions = await page.locator('.product-zoom__item img').boundingBox();
     expect(AfterZoomOutImageDimensions.width).toEqual(NormalImageDimensions.width)

*/
/*
    // Validate product details: name, price, description, available sizes/colors.

    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(2).click()
    await page.locator(".product-tile__media-container").nth(1).click()
     
    await expect(page.locator("h1")).toContainText('Alexis Knit Dress')

    await expect(page.locator('.price').first()).toContainText('₹ 22,600')

    await expect(page.locator("[data-product-component='long-description']")).toContainText('Try not to play favorites. The Alexis Knit Dress is a strapless midi dress with a drop waist and ruching details. May cause compliments.')

    await expect(page.getByRole('button', { name: /Color:/ })).toHaveCount(1);

    await page.locator(".pdp_sizepicker").click()
    await expect(page.locator(".selectable.product-attribute__sizepicker")).toHaveCount(5); 
    await expect(page.locator(".unselectable.product-attribute__sizepicker")).toHaveCount(0); 

*/
    //Add to bag : Without selecting size → verify appropriate error.
/*
    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(2).click()
    await page.locator(".product-tile__media-container").nth(1).click()


    await expect(page.locator('label[aria-expanded="false"]')).toBeVisible()

    await page.locator("[data-product-component='add-button']").click()
    await expect(page.locator('label[aria-expanded="true"]')).toBeVisible()

    await page.locator(".pdp_sizepicker").click()
*/


    //Add to bag button: With size & color → successfully adds product.
/*
    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(2).click()
    await page.locator(".product-tile__media-container").nth(1).click()
    
    if((await page.locator('button[data-attr="color"]').count()) > 0){

        await page.getByRole('button', { name: 'Color: Olive' }).click()

    }

    await page.locator(".pdp_sizepicker").click()
    await page.locator("[data-title='Size: XS']").click()  

    await page.locator("[data-product-component='add-button']").click()

    await expect(page.locator("#minicart-link-desktop")).toBeVisible();

    await expect(page.getByRole('link', { name: 'Alexis Knit Dress' })).toBeVisible();

 */  

/*
    //Check product recommendations / similar items if present.

    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(2).click()
    await page.locator(".product-tile__media-container").nth(1).click()

    await expect(await page.getByText("we’re cute too")).toBeVisible();
    await expect(page.locator("section.product-list > div > div").first()).toBeVisible()

    let recommendationProductCount = await page.locator("section.product-list > div > div").count()
    console.log(recommendationProductCount)
    await expect(recommendationProductCount).toBeGreaterThan(0)

*/

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    //Product Detail Page (PDP) Tests
    //Filter tests: Apply filters like category (e.g., Dresses), size, color, price range, and verify results.

/*
    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(4).click()
    
    await expect(page.locator(".product-tile__media-container").first()).toBeVisible()

    let BeforeFilterProductNames = await page.locator(".product-tile__name").allTextContents()
    BeforeFilterProductNames = BeforeFilterProductNames.map(name => name.trim()).slice(0, 10); 

    if (await page.locator('button:has-text("filter by"), button:has-text("all filters")').isVisible()) {
        await page.locator('button:has-text("filter by"), button:has-text("all filters")').click();
    }

    await alltests.applyFilter(page, 'size', 'clothing', 'XL'); 
    // await alltests.applyFilter(page, 'size', 'denim', '32');
    // await alltests.applyFilter(page, 'wash', '', 'Printed');
    // await alltests.applyFilter(page, 'rise', '', 'Mid Rise');
    // await alltests.applyFilter(page, 'leg', '', 'Relaxed');
    // await alltests.applyFilter(page, 'fabric', '', 'Rigid Denim');
    // await alltests.applyFilter(page, 'sustainability', '', 'Recycled material'); 

    await page.locator(".refinement-bar__footer-apply").click();
    await expect(page.locator(".product-tile__media-container").first()).toBeVisible()

    let AfterFilterProductNames = await page.locator(".product-tile__name").allTextContents()
    AfterFilterProductNames = AfterFilterProductNames.map(name => name.trim()).slice(0, 10); 

    expect(BeforeFilterProductNames).not.toEqual(AfterFilterProductNames)
*/

    //in store availability filter 
/*
    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(4).click()
    await expect(page.locator(".product-tile__media-container").first()).toBeVisible()

    let BeforeFilterProductNames = await page.locator(".product-tile__name").allTextContents()
    BeforeFilterProductNames = BeforeFilterProductNames.map(name => name.trim()).slice(0, 10); 

    if (await page.locator('button:has-text("filter by"), button:has-text("all filters")').isVisible()) {
        await page.locator('button:has-text("filter by"), button:has-text("all filters")').click();
    }

    await page.locator(".refinement-bar__title").waitFor()
    await alltests.applyInStoreAvailabilityFilter(page,"10001","50");

    let DistanceToStore = await page.locator(".sts-store__distance").allTextContents()
    DistanceToStore = DistanceToStore.map(distance => distance.trim()).map(distance => distance.replace("miles", "").trim()).map(Number)
    DistanceToStore = [...new Set(DistanceToStore)];
    let ExpectedOrderOfDistanceToStore = DistanceToStore.sort((a,b) => a-b)
    expect(DistanceToStore).toEqual(ExpectedOrderOfDistanceToStore)

    await page.locator(".sts-store").nth(0).locator("div label").click();

    await expect(page.locator(".refinement-bar__footer-apply")).toBeEnabled()

    await page.locator(".refinement-bar__footer-apply").click();
    await expect(page.locator(".product-tile__media-container").first()).toBeVisible()

    let AfterFilterProductNames = await page.locator(".product-tile__name").allTextContents()
    AfterFilterProductNames = AfterFilterProductNames.map(name => name.trim()).slice(0, 10); 

    expect(BeforeFilterProductNames).not.toEqual(AfterFilterProductNames)

*/
/*
    //Product count matches displayed count after filter
     await expect(page.locator(".product-tile__name").last()).toBeVisible()
    let AfterFilterProductCount = await page.locator(".product-tile__name").count()

    let ProductCountDisplayed = await page.locator(".refinement-bar__count").textContent()
    ProductCountDisplayed = Number(ProductCountDisplayed.trim().split(" ")[0].trim())

    expect(AfterFilterProductCount).toEqual(ProductCountDisplayed)

*/




    //Filter tests: Remove filters and verify the list resets.
/*
    BeforeFilterProductNames = await page.locator(".product-tile__name").allTextContents()
    BeforeFilterProductNames = BeforeFilterProductNames.map(name => name.trim()).slice(0, 10);

    await page.locator('button:has-text("filter by"), button:has-text("all filters")').first().click();
    await page.getByRole('button', { name: 'Reset, all refinements' }).click()
    await expect(page.locator(".refinement-bar__title")).toContainText("filters (0)")
    await (page.locator(".refinement-bar__footer-apply")).click()

    AfterFilterProductNames = await page.locator(".product-tile__name").allTextContents()
    AfterFilterProductNames = AfterFilterProductNames.map(name => name.trim()).slice(0, 10); 

    expect(AfterFilterProductNames).not.toEqual(BeforeFilterProductNames)
*/


    //Sort tests: Sort by price low → high, high → low and ensure correct order.

    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(4).click()
    await expect(page.locator(".product-tile__media-container").first()).toBeVisible()

    let BeforeFilterProductNames = await page.locator(".product-tile__name").allTextContents()
    BeforeFilterProductNames = BeforeFilterProductNames.map(name => name.trim()).slice(0, 10); 

    if (await page.locator('button:has-text("sort by"), button:has-text("sort")').isVisible()) {
         await page.locator('button:has-text("sort by"), button:has-text("sort")').click();
    }

    await page.locator(".sort-dropdown__title").waitFor()

    await alltests.sortBy(page,"newest");
    if (await page.locator('button:has-text("sort by"), button:has-text("sort")').isVisible()) {
         await page.locator('button:has-text("sort by"), button:has-text("sort")').click();
    }

    await page.locator(".sort-dropdown__title").waitFor()

    await alltests.sortBy(page,"best of");
    //await alltests.sortBy(page,"newest");
    //await alltests.sortBy(page,"priced high to low");
    //await alltests.sortBy(page,"priced low to high");
    //await alltests.sortBy(page,"carbon savings");

    await expect(page.locator(".product-tile__media-container").first()).toBeVisible()
    await page.waitForTimeout(1000)

    let AfterFilterProductNames = await page.locator(".product-tile__name").allTextContents()
    AfterFilterProductNames = AfterFilterProductNames.map(name => name.trim()).slice(0, 10); 

    expect(BeforeFilterProductNames).not.toEqual(AfterFilterProductNames)


    //Check product hover actions (e.g., quick view).
/*
    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(4).click()
    await expect(page.locator(".product-tile__media-container").first()).toBeVisible()

    const productName = "Cary Low Rise Slouchy Wide Leg Jeans";
    const colorName = "Mahi";

    const product = page.locator(".product-tile").filter({ hasText: productName }).first();
    await product.scrollIntoViewIfNeeded();

    await product.hover({ force: true });

    let productSize = "26"
    let selectProductSizeButton =  page.locator(`[data-attr-type='quickAdd'][aria-label="${productSize}"]:not(.unselectable):not(.waitlist)`)

    await expect(selectProductSizeButton.first()).toBeVisible();

    if(await selectProductSizeButton.count() > 0)
    {
         await selectProductSizeButton.first().click()
    }
    else{
      throw new Error(`Size ${productSize} is not selectable`)
    }


    const moreColors = product.locator(".product-tile__colors-counter").first();
    await moreColors.waitFor();
    await moreColors.hover({ force: true });

    const color = product.locator(`a.product-tile__swatch[title="${colorName}"]`);
    await color.first().waitFor({ state: "visible" });
    await color.first().click();
   
    await product.hover({ force: true });

 */   



   //Product count matches displayed count after sort.
/*
    // Add this at start of test : test.setTimeout(120000);
    let ProductCountDisplayed = await page.locator(".refinement-bar__count").textContent()
    ProductCountDisplayed = Number(ProductCountDisplayed.trim().split(" ")[0].trim())

    const products = page.locator(".product-tile");
    let AfterSortProductLoaded = await page.locator(".product-tile").count()

    while (AfterSortProductLoaded < ProductCountDisplayed) {
    
    await products.last().scrollIntoViewIfNeeded();

    // wait until new products are added
    await page.waitForFunction(
        (prev) => document.querySelectorAll('.product-tile').length > prev,
        AfterSortProductLoaded
    );

    AfterSortProductLoaded = await products.count();
    }

    expect(AfterSortProductLoaded).toBe(ProductCountDisplayed);
  
*/


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    //Cart Tests
    //Validate view cart contents shows correct items added from PDP.
/*
    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(4).click()
    await page.waitForTimeout(1000)
    await expect(page.locator(".product-tile__media-container").first()).toBeVisible()


    let ProductNameToAddToCart = 'Cary Low Rise Slouchy Wide Leg Jeans'
    await page.waitForTimeout(3000)
    await page.locator('.product-tile__name').filter({ hasText: ProductNameToAddToCart }).first().click();

    await page.locator(".pdp_sizepicker").click()
    await page.locator("[data-title='Size: 24']").click()

    await page.waitForTimeout(1000)
    await expect(page.locator("[data-product-component='add-button']")).toBeVisible();
    await page.locator("[data-product-component='add-button']").click()
    await page.waitForTimeout(4000)

    await expect(page.locator(".line-item__info a").filter({ hasText: "Cary Low Rise Slouchy Wide Leg Jeans"})).toBeVisible();

   
 


    let ProductName = "Cary Low Rise Slouchy Wide Leg Jeans"
    let ProductInCart = await page.locator('[class="line-item__info"]').filter({hasText: ProductName})
    let Quantity = await ProductInCart.locator('[data-product-component="qty"]')
    await expect(Quantity).toHaveValue("1")

    await page.getByRole('button', {name: 'Close shopping cart panel'}).click()    
*/

/*
    //await page.goBack() 
    await page.getByRole('navigation', { name: 'Main menu' }).getByRole('menuitem').getByRole('link').nth(4).click()
    await page.waitForTimeout(1000)
    await expect(page.locator(".product-tile__media-container").first()).toBeVisible()


    ProductNameToAddToCart = 'Kat Low Rise Straight Cropped Jeans'
    await page.locator('.product-tile__name').filter({ hasText: ProductNameToAddToCart }).first().click();

    await page.locator(".pdp_sizepicker").click()
    await page.locator("[data-title='Size: 24']").click()
  
    const addToBag = page.locator('[data-product-component="add-button"]');
    await expect(addToBag).toBeVisible();
    await expect(addToBag).toBeEnabled();
    await page.locator("[data-product-component='add-button']").click()




    await expect(page.getByRole('link', { name: 'Kat Low Rise Straight Cropped Jeans' })).toBeVisible();


    ProductName = "Kat Low Rise Straight Cropped Jeans"
    ProductInCart = await page.locator('[class="line-item__info"]').filter({hasText: ProductName})
    Quantity = await ProductInCart.locator('[data-product-component="qty"]')
    await page.waitForTimeout(2000)
    //await expect(Quantity).toHaveValue("1")

    //await page.getByRole('button', {name: 'Close shopping cart panel'}).click()  

*/

    //Test update quantity of items in the cart.
 /*   
    await page.locator("#minicart-link-desktop").click()   

    ProductName = "Cary Low Rise Slouchy Wide Leg Jeans"  //ADD PRODUCTS BEFORE RUNNING THIS TEST

    await alltests.ChangeQuantityInBag(page,'increase', "4", ProductName);
    await alltests.ChangeQuantityInBag(page,'decrease', "2", ProductName);

    ProductInCart = await page.locator('[class="line-item__info"]').filter({hasText: ProductName})
    const quantityBox = ProductInCart.getByRole('textbox', { name: 'Quantity' });
    const currentQty = await quantityBox.inputValue();
    await expect(Number(currentQty)).toBe(2);
*/
 
    //Verify remove item functionality.

/*
    await page.locator("#minicart-link-desktop").click()   

    ProductName = "Cary Low Rise Slouchy Wide Leg Jeans"

    await alltests.RemoveItemFromBag(page, ProductName)
    await alltests.EmptyBag(page)

    if(await page.locator("[data-minicart-component='empty-message']")){
        await expect(page.locator("[data-minicart-component='empty-message']")).toBeVisible()

    }else{

        ProductInCart = page.locator('.line-item__info').filter({ hasText: ProductName });
        await expect(ProductInCart).toHaveCount(0);
    }
    
*/



    //Total price updates correctly when items are added/removed or quantity changed.
/*
    let TotalBillAmtCalculated = 0

    const TotalBillAmt = Number((await page.locator(".sub-total").innerText()).replace(/[^\d.]/g, ""));
    console.log(TotalBillAmt);

    let AllProductsInCart = await page.locator('[class="line-item__info"]')

    for (let i=0; i < await AllProductsInCart.count(); i++) {
        
        let quantityBox = Number(await AllProductsInCart.nth(i).getByRole('textbox', { name: 'Quantity' }).inputValue());
        let priceOfProduct    = Number((await AllProductsInCart.nth(i).locator('span[itemprop="price"]').innerText()).replace(/[^\d.]/g, ""));

        TotalBillAmtCalculated += quantityBox * priceOfProduct
        console.log(TotalBillAmtCalculated);
    }

    await expect(TotalBillAmtCalculated).toEqual(TotalBillAmt)

*/




////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

    //Checkout Flow Tests (Verify this with signed-in & guest users.)
    //Proceed to checkout and validate navigation to the checkout page.
/*
    await page.locator("#minicart-link-desktop").click()     //increase the timeout to 1200000

    var checkoutFrame = page.frameLocator('#Intrnl_CO_Container');

    await Promise.all([
        page.waitForURL(/checkout-begin/),
        page.locator("#minicart-checkout-button").click()
    ]);

    await expect(page.locator("#Intrnl_CO_Container")).toBeVisible( {timeout: 120000});

    await expect(checkoutFrame.getByRole('article')).toHaveCount(1);
    await expect(checkoutFrame.getByRole('article', {name: 'Cary Low Rise Slouchy Wide Leg Jeans'})).toBeVisible();

    let productName = "Cary Low Rise Slouchy Wide Leg Jeans";
    let product = checkoutFrame.getByRole("article", { name: productName });
    await expect(product.locator(".product-qty")).toHaveText("1");
*/

    //Shipping details validation: Empty fields → show errors.
/*
    var checkoutFrame = page.frameLocator('#Intrnl_CO_Container');

    await checkoutFrame.locator("#CheckoutData_BillingAddressBookName").fill("")
    await checkoutFrame.locator("#CheckoutData_BillingFirstName").fill("")
    await checkoutFrame.locator("#CheckoutData_BillingLastName").fill("")
    await checkoutFrame.locator("#CheckoutData_BillingAddress1").fill("")
    await checkoutFrame.locator("#CheckoutData_BillingAddress2").fill("")
    await checkoutFrame.locator("#BillingCity").fill("")
    await checkoutFrame.locator("#BillingZIP").fill("")
    await checkoutFrame.locator("#CheckoutData_BillingPhone").fill("")
    await checkoutFrame.locator("#CheckoutData_BillingPhone").press("Tab")


    await expect(checkoutFrame.locator('#CheckoutData_BillingFirstName')).toHaveClass(/input-validation-error/);
    await expect(checkoutFrame.locator("#CheckoutData_BillingFirstName + .invalid-feedback")).toHaveText("First Name is required");

    await expect(checkoutFrame.locator('#CheckoutData_BillingLastName')).toHaveClass(/input-validation-error/);
    await expect(checkoutFrame.locator("#CheckoutData_BillingLastName + .invalid-feedback")).toHaveText("Last Name is required");

    await expect(checkoutFrame.locator('#CheckoutData_BillingAddress1')).toHaveClass(/input-validation-error/);
    await expect(checkoutFrame.locator("#CheckoutData_BillingAddress1 + .invalid-feedback")).toHaveText("Address Line 1 is required");

    await expect(checkoutFrame.locator('#BillingCity')).toHaveClass(/input-validation-error/);
    await expect(checkoutFrame.locator("#BillingCity + .invalid-feedback")).toHaveText("City / Suburb is required");

    await expect(checkoutFrame.locator('#BillingZIP')).toHaveClass(/input-validation-error/);
    await expect(checkoutFrame.locator("#BillingZIP-error-message")).toHaveText("Zip / Postcode is required");

    await expect(checkoutFrame.locator('#CheckoutData_BillingPhone')).toHaveClass(/input-validation-error/);
    await expect(checkoutFrame.locator("#CheckoutData_BillingPhone + .invalid-feedback")).toHaveText("Mobile Phone is required");

    let emailAutofilled = await checkoutFrame.locator("#CheckoutData_Email").inputValue();
    expect(emailAutofilled).toBe("uttamraj08+0010@gmail.com");

    await checkoutFrame.locator("#BillingCountryID").selectOption({label: "India"});
    await expect(checkoutFrame.locator("#BillingCountryID option:checked")).toHaveText("India");
*/

    // Valid input → proceed.
/*
    var checkoutFrame = page.frameLocator('#Intrnl_CO_Container');

    await checkoutFrame.locator("#CheckoutData_BillingAddressBookName").fill("MyAddress")
    await checkoutFrame.locator("#CheckoutData_BillingFirstName").fill("Uttam")
    await checkoutFrame.locator("#CheckoutData_BillingLastName").fill("PD")
    await checkoutFrame.locator("#CheckoutData_BillingAddress1").fill("House No 1, goa")
    await checkoutFrame.locator("#CheckoutData_BillingAddress2").fill("")
    await checkoutFrame.locator("#BillingCity").fill("Margao")
    await checkoutFrame.locator("#BillingZIP").fill("123456")
    await checkoutFrame.locator("#CheckoutData_BillingPhone").fill("9999999999")
    await checkoutFrame.locator("#CheckoutData_BillingPhone").press("Tab")

    await alltests.ValidateCheckoutFieldSuccess(checkoutFrame, "CheckoutData_BillingFirstName");
    await alltests.ValidateCheckoutFieldSuccess(checkoutFrame, "CheckoutData_BillingLastName");
    await alltests.ValidateCheckoutFieldSuccess(checkoutFrame, "CheckoutData_BillingAddress1");
    await alltests.ValidateCheckoutFieldSuccess(checkoutFrame, "BillingCity");
    await alltests.ValidateCheckoutFieldSuccess(checkoutFrame, "BillingZIP");
    await alltests.ValidateCheckoutFieldSuccess(checkoutFrame, "CheckoutData_BillingPhone");

    let emailAutofilled = await checkoutFrame.locator("#CheckoutData_Email").inputValue();
    expect(emailAutofilled).toBe("uttamraj08+0010@gmail.com");

    await checkoutFrame.locator("#BillingCountryID").selectOption({label: "India"});
    await expect(checkoutFrame.locator("#BillingCountryID option:checked")).toHaveText("India");
*/

    //Payment tests: Incorrect card details → appropriate error.
/*
    var checkoutFrame = page.frameLocator('#Intrnl_CO_Container');
    let paymentFrame = checkoutFrame.frameLocator("#secureWindow");

    await paymentFrame.locator("#cardNum").fill("123")
    await paymentFrame.getByRole("combobox", { name: "Month" }).selectOption({ label: "01" });
    await paymentFrame.getByRole("combobox", { name: "Year" }).selectOption({ label: "2028" });
    await paymentFrame.locator("#cvdNumber").fill("123")


    await expect(paymentFrame.locator('#cardNum')).toHaveClass(/input-validation-error/);
    await expect(paymentFrame.locator("#cardNum-error-message")).toHaveText("Card number is not valid.");


    await expect(paymentFrame.getByRole("combobox", { name: "Month" }).locator("option:checked")).toHaveText("01");
    await expect(paymentFrame.getByRole("combobox", { name: "Year" }).locator("option:checked")).toHaveText("2028");

*/




 
    // empty bag code
/*
    await page.locator('#minicart-link-desktop').click();
    await page.locator("[data-mini-cart-component='view-bag']").click()

    await alltests.EmptyBagLoggedIn_Validation(page)
*/



}) 