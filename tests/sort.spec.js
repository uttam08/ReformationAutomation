import {expect, test} from '@playwright/test';
const { CommonActions } = require('../utils/CommonActions');
const { ProductListingActions } = require('../utils/ProductListingActions');

// npx playwright test tests/sort.spec.js --headed --project ChromeBrowser

const actions  = new CommonActions();
const sortAction  = new ProductListingActions();

test.beforeEach(async ({ page }) => {

    await actions.launchApplication(page);
    await sortAction.openJeansCategory(page);

})

test.describe("Product Sorting", () => {

        //Sort tests: Sort by price low → high, high → low and ensure correct order.
    test("Verify sorting -- best of" , async({page}) => {

        const beforeSortProductNames = await sortAction.getVisibleProductNames(page);

        await sortAction.sortBy(page,"best of");

        const afterSortProductNames = await sortAction.getVisibleProductNames(page);
        expect(beforeSortProductNames).not.toEqual(afterSortProductNames);

    })

        //Sort tests: Sort by price low → high, high → low and ensure correct order.
    test("Verify sorting -- newest" , async({page}) => {

        const beforeSortProductNames = await sortAction.getVisibleProductNames(page);

        await sortAction.sortBy(page,"newest");

        const afterSortProductNames = await sortAction.getVisibleProductNames(page);
        expect(beforeSortProductNames).not.toEqual(afterSortProductNames);

    })


        //Sort tests: Sort by price low → high, high → low and ensure correct order.
    test("Verify sorting -- priced high to low" , async({page}) => {

        const beforeSortProductNames = await sortAction.getVisibleProductNames(page);

        await sortAction.sortBy(page,"priced high to low");

        const afterSortProductNames = await sortAction.getVisibleProductNames(page);
        expect(beforeSortProductNames).not.toEqual(afterSortProductNames);

    })


        //Sort tests: Sort by price low → high, high → low and ensure correct order.
    test("Verify sorting -- priced low to high" , async({page}) => {

        const beforeSortProductNames = await sortAction.getVisibleProductNames(page);

        await sortAction.sortBy(page,"priced low to high");

        const afterSortProductNames = await sortAction.getVisibleProductNames(page);
        expect(beforeSortProductNames).not.toEqual(afterSortProductNames);

    })


        //Sort tests: Sort by price low → high, high → low and ensure correct order.
    test("Verify sorting -- carbon savings" , async({page}) => {

        const beforeSortProductNames = await sortAction.getVisibleProductNames(page);

        await sortAction.sortBy(page,"carbon savings");

        const afterSortProductNames = await sortAction.getVisibleProductNames(page);
        expect(beforeSortProductNames).not.toEqual(afterSortProductNames);

    })
        

    //Product count matches displayed count after sort.
    test("Verify the ProductCountDisplayed" , async({page}) => {
        // Add this at start of test : test.setTimeout(120000);
        const productCountDisplayed = await filterSortActions.getDisplayedProductCount(page);

        const afterSortProductLoaded = await filterSortActions.loadAllProducts(page);
        expect(afterSortProductLoaded).toBe(productCountDisplayed);
    
    }) 

})