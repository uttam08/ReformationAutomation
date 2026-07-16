class LoginPage {

    constructor(page) {

        //Account Flyout
        this.accountFlyoutTrigger = page.locator("#accountFlyoutTriggerDesktop");
        this.accountFlyout = page.locator("#accountFlyout");
        this.signInButton = page.locator("#accountFlyout #sign-in-button");

        //Authentication Modal
        this.authModal = page.locator("#modal-auth");
        this.registerTab = page.locator('a[href="#register"]');
        this.registerTabPanel = page.locator('[data-auth-component="register-tab-modal"]');

        //Registration
        this.registrationEmail = page.locator("#registration-form-email");
        this.registrationConfirmEmail = page.locator("#registration-form-email-confirm");
        this.registrationPassword = page.locator('[name="dwfrm_profile_login_password"]');
        this.registrationConfirmPassword = page.locator('[name="dwfrm_profile_login_passwordconfirm"]');
        this.createAccountButton = page.getByRole('button', { name: 'Create an account' });

        //Login
        this.loginEmail = this.authModal.locator("#login-form-email");
        this.loginPassword = this.authModal.locator("#login-form-password");
        this.loginButton = page.getByRole("button", { name: "sign in" });

        //Account
        this.myAccountLink = page.getByRole("link", { name: "my account" });
        this.logoutLink = page.locator("a[href='/logout']").filter({ visible: true });

        //Registration Success
        this.welcomeMessage = page.locator("main .secondary-navigation__welcome").filter({ visible: true });

        //Login Validation
        this.loginError = page.locator("button#sign-in-button + .invalid-feedback");

        //Registration Validation
        this.registrationEmailError = page.locator("#registration-form-email + .invalid-feedback");
        this.registrationConfirmEmailError = page.locator("#registration-form-email-confirm + .invalid-feedback");
        this.registrationPasswordError = page.locator("[name='dwfrm_profile_login_password'] ~ .invalid-feedback");
        this.registrationConfirmPasswordError = page.locator("[name='dwfrm_profile_login_passwordconfirm'] + .invalid-feedback");

        //Registration Fields
        this.registrationEmailField = page.locator("#registration-form-email");
        this.registrationConfirmEmailField = page.locator("#registration-form-email-confirm");
        this.registrationPasswordField = page.locator('[name="dwfrm_profile_login_password"]');
        this.registrationConfirmPasswordField = page.locator('[name="dwfrm_profile_login_passwordconfirm"]');
    }

}

module.exports = { LoginPage };