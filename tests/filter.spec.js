import {expect, test} from '@playwright/test';
const { CommonActions } = require('../utils/CommonActions');
const { ProductListingActions } = require('../utils/ProductListingActions');
const filters = require("../fixtures/filters.json");

// npx playwright test tests/filter.spec.js --headed --project ChromeBrowser

const actions  = new CommonActions();
const filterAction  = new ProductListingActions();

test.beforeEach(async ({ page }) => {

    await actions.launchApplication(page);
    await filterAction.openJeansCategory(page);

})

test.describe("Product Filters", () => {

        //Apply Size Filter XL filter
    test("Verify Size Filter XL" , async({page}) => {

        const beforeFilterProductNames = await filterAction.getVisibleProductNames(page);

        await filterAction.applyFilter(page, filters.sizeFilterClothing.type, filters.sizeFilterClothing.category, filters.sizeFilterClothing.value); 

        const afterFilterProductNames = await filterAction.getVisibleProductNames(page);
        expect(beforeFilterProductNames).not.toEqual(afterFilterProductNames);

    })

            //Apply Size Filter 32 filter and verify results.
    test("Verify Size Filter 32" , async({page}) => {

        const beforeFilterProductNames = await filterAction.getVisibleProductNames(page);

        await filterAction.applyFilter(page, filters.sizeFilterDenim.type, filters.sizeFilterDenim.category, filters.sizeFilterDenim.value);

        const afterFilterProductNames = await filterAction.getVisibleProductNames(page);
        expect(beforeFilterProductNames).not.toEqual(afterFilterProductNames);

    })

            //Apply Wash filters and verify results.
    test("Verify Wash Filters" , async({page}) => {

        const beforeFilterProductNames = await filterAction.getVisibleProductNames(page);

        await filterAction.applyFilter(page, filters.washFilter.type, filters.washFilter.category, filters.washFilter.value);

        const afterFilterProductNames = await filterAction.getVisibleProductNames(page);
        expect(beforeFilterProductNames).not.toEqual(afterFilterProductNames);

    })

            //Apply rise filters and verify results.
    test("Verify Rise Filters" , async({page}) => {

        const beforeFilterProductNames = await filterAction.getVisibleProductNames(page);

        await filterAction.applyFilter(page, filters.riseFilter.type, filters.riseFilter.category, filters.riseFilter.value);

        const afterFilterProductNames = await filterAction.getVisibleProductNames(page);
        expect(beforeFilterProductNames).not.toEqual(afterFilterProductNames);

    })


            //Apply leg filter and verify results.
    test("Verify Leg Filters" , async({page}) => {

        const beforeFilterProductNames = await filterAction.getVisibleProductNames(page);

        await filterAction.applyFilter(page, filters.legFilter.type, filters.legFilter.category, filters.legFilter.value);

        const afterFilterProductNames = await filterAction.getVisibleProductNames(page);
        expect(beforeFilterProductNames).not.toEqual(afterFilterProductNames);

    })


            //Apply fabric filter and verify results.
    test("Verify Fabric Filters" , async({page}) => {

        const beforeFilterProductNames = await filterAction.getVisibleProductNames(page);

        await filterAction.applyFilter(page, filters.fabricFilter.type, filters.fabricFilter.category, filters.fabricFilter.value);

        const afterFilterProductNames = await filterAction.getVisibleProductNames(page);
        expect(beforeFilterProductNames).not.toEqual(afterFilterProductNames);

    })


            //Apply sustainability filters and verify results.
    test("Verify Sustainability Filters" , async({page}) => {

        const beforeFilterProductNames = await filterAction.getVisibleProductNames(page);

        await filterAction.applyFilter(page, filters.sustainabilityFilter.type, filters.sustainabilityFilter.category, filters.sustainabilityFilter.value); 

        const afterFilterProductNames = await filterAction.getVisibleProductNames(page);
        expect(beforeFilterProductNames).not.toEqual(afterFilterProductNames);

    })

        //in store availability filter 
    test("Verify InStore Availability Filter " , async({page}) => {

        const beforeFilterProductNames = await filterAction.getVisibleProductNames(page);

        await filterAction.applyInStoreAvailabilityFilter(page,filters.inStoreAvailability.zipCode, filters.inStoreAvailability.distance);

        const afterFilterProductNames = await filterAction.getVisibleProductNames(page);
        expect(beforeFilterProductNames).not.toEqual(afterFilterProductNames);

    })

        //Product count matches displayed count after filter
    test("Verify Product Count After Filter" , async({page}) => {

        await filterAction.applyFilter(page, filters.sizeFilterClothing.type, filters.sizeFilterClothing.category, filters.sizeFilterClothing.value); 
        
        await expect(page.locator(".product-tile__name").last()).toBeVisible()
        let AfterFilterProductCount = await page.locator(".product-tile__name").count()

        let ProductCountDisplayed = await page.locator(".refinement-bar__count").textContent()
        ProductCountDisplayed = Number(ProductCountDisplayed.trim().split(" ")[0].trim())

        expect(AfterFilterProductCount).toEqual(ProductCountDisplayed)
    })



        //Filter tests: Remove filters and verify the list resets.
    test("Verify Removal of Filter and Reset Of the List" , async({page}) => {

        const beforeFilterProductNames = await filterAction.getVisibleProductNames(page);

        await filterAction.applyFilter(page, filters.sizeFilterClothing.type, filters.sizeFilterClothing.category, filters.sizeFilterClothing.value); 
        await filterAction.removeAllFilters(page);

        const afterFilterProductNames = await filterAction.getVisibleProductNames(page);
        expect(beforeFilterProductNames).toEqual(afterFilterProductNames);

    }) 
}) 