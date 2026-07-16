import { test, expect } from '@playwright/test';
const { CommonActions } = require('../utils/Actions');
const { LoginActions } = require('../utils/LoginActions');
const { LoginPage } = require('../pages/LoginPage');
const users = require("../fixtures/users.json");
const login = require("../fixtures/login.json");

// npx playwright test tests/login.spec.js --headed --project ChromeBrowser

const actions = new CommonActions();
const loginActions = new LoginActions();

let loginPage;

test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);

    await actions.launchApplication(page);

});

test.describe("User Authentication", () => {

    // User registration: Successful registration.
    test("Verify successful account registration", async ({ page }) => {

        await loginActions.registerNewAccount(page, users.NewUser.email, users.NewUser.password);

        await expect(loginPage.welcomeMessage).toHaveText(login.messages.welcome);
        await expect(loginPage.logoutLink).toBeVisible();
    });


    // User registration: Mandatory fields validation.
    test("Verify mandatory field validation during new account registration", async ({ page }) => {

        await loginActions.registerNewAccount(page, users.emptyUser.email, users.emptyUser.password);

        await expect(loginPage.registrationEmailField).toHaveClass(/is-invalid/);
        await expect(loginPage.registrationEmailError).toHaveText(login.validation.emailRequired);

        await expect(loginPage.registrationConfirmEmailField).toHaveClass(/is-invalid/);
        await expect(loginPage.registrationConfirmEmailError).toHaveText(login.validation.confirmEmailRequired);

        await expect(loginPage.registrationPasswordField).toHaveClass(/is-invalid/);
        await expect(loginPage.registrationPasswordError).toHaveText(login.validation.passwordRequired);

        await expect(loginPage.registrationConfirmPasswordField).toHaveClass(/is-invalid/);
        await expect(loginPage.registrationConfirmPasswordError).toHaveText(login.validation.confirmPasswordRequired);
    });


    // Account already exists.
    test("Verify Account Already Exists Error", async ({ page }) => {

        await loginActions.registerNewAccount(page, users.validUser.email, users.validUser.password);

        await expect(loginPage.registrationEmailField).toHaveClass(/is-invalid/);
        await expect(loginPage.registrationEmailError).toHaveText(login.messages.accountExists);
    });


    // Successful login.
    test("Verify successful login", async ({ page }) => {

        await loginActions.login(page, users.validUser.email, users.validUser.password);

        await loginPage.accountFlyoutTrigger.click();
        await expect(loginPage.myAccountLink).toBeVisible();
    });


    // Invalid login.
    test("Verify Login with Incorrect Credentials", async ({ page }) => {

        await loginActions.login(page, users.invalidUser.email, users.invalidUser.password);

        await expect(loginPage.loginError).toHaveText(login.messages.loginError);
    });


    // Logout.
    test("Verify logout", async ({ page }) => {

        await loginActions.login(page, users.validUser.email, users.validUser.password);
        await loginActions.logout(page);

        await loginPage.accountFlyoutTrigger.click();
        await expect(loginPage.signInButton).toBeVisible();
    });

});