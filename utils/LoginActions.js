const { expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");

class LoginActions {

    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
    }

    async registerNewAccount(emailID, password) {

        await this.loginPage.accountFlyoutTrigger.click();
        await expect(this.loginPage.accountFlyout).toHaveClass(/toggle--active/);

        await this.loginPage.signInButton.click();
        await expect(this.loginPage.authModal).toHaveClass(/modal-active/);

        await this.loginPage.registerTab.click();
        await expect(this.loginPage.registerTabPanel).toHaveClass(/toggle--active/);

        await this.loginPage.registrationEmail.fill(emailID);
        await this.loginPage.registrationConfirmEmail.fill(emailID);

        await this.loginPage.registrationPassword.fill(password);
        await this.loginPage.registrationConfirmPassword.fill(password);

        await this.loginPage.createAccountButton.click();
    }

    async login(emailID, password) {

        await this.loginPage.accountFlyoutTrigger.click();
        await expect(this.loginPage.accountFlyout).toHaveClass(/toggle--active/);

        await this.loginPage.signInButton.click();
        await expect(this.loginPage.authModal).toHaveClass(/modal-active/);

        await this.loginPage.loginEmail.fill(emailID);
        await this.loginPage.loginPassword.fill(password);

        await this.loginPage.loginButton.click();
    }

    async logout() {

        await this.loginPage.accountFlyoutTrigger.click();
        await this.loginPage.myAccountLink.click();
        await this.loginPage.logoutLink.click();
    }
}

module.exports = { LoginActions };