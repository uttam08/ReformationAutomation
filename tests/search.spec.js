import { test } from '@playwright/test';
const { CommonActions } = require('../utils/CommonActions');
const { SearchActions } = require('../utils/SearchActions');
const search = require("../fixtures/search.json");

// npx playwright test tests/search.spec.js --headed --project ChromeBrowser

const actions = new CommonActions();
let searchActions;

test.beforeEach(async ({ page }) => {

    searchActions = new SearchActions(page);
    await actions.launchApplication(page);

});

test.describe("Product Search", () => {

    test("Verify search results for a valid keyword", async () => {

        await searchActions.search(search.validSearch.keyword);
        await searchActions.verifySearchResults(search.validSearch.expectedResultText);
    });


    test("Verify product details page opens from search results", async () => {

        await searchActions.search(search.validSearch.keyword);
        await searchActions.verifySearchResults(search.validSearch.expectedResultText);
        await searchActions.openProduct(5);
        await searchActions.verifyProductName(search.products.primaryProduct.name);
    });


    test("Verify product details page opens from search URL", async () => {

        await searchActions.openSearchUrl(search.validSearch.keyword);
        await searchActions.openProduct(0);
        await searchActions.verifyProductName(search.products.secondaryProduct.name);
    });

});