import { test } from "@playwright/test";
const { CommonActions } = require("../utils/CommonActions");
const { NavigationActions } = require("../utils/NavigationActions");
const navigation = require("../fixtures/navigation.json");

const actions = new CommonActions();
let navigationActions;

test.beforeEach(async ({ page }) => {

    navigationActions = new NavigationActions(page);
    await actions.launchApplication(page);

});

test.describe("Navigate Between Different Pages", () => {

    test("Verify navigation menu links redirect to correct category pages", async () => {

        for (let i = 0; i < navigation.menu.length; i++) {

            await navigationActions.openMenu(i);
            await navigationActions.verifyHeading(navigation.menu[i].heading);
        }
    });

    test("Verify logo click returns to the home page from other pages", async () => {

        for (const url of navigation.pages) {

            await navigationActions.openPage(url);
            await navigationActions.clickLogo();
            await navigationActions.verifyHomePage(navigation.home);
        }
    });

});