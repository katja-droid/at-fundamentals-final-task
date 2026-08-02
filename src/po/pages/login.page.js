const BasePage = require('./base.page');

class LoginPage extends BasePage {
    USER_NAME_INPUT_LOCATOR = '//input[@id="user-name"]';
    PASSWORD_INPUT_LOCATOR = '//input[@id="password"]';
    LOGIN_BTN_LOCATOR = '//input[@id="login-button"]';

    constructor() {
        super('/');
    }

    get usernameInput() {
        return $(this.USER_NAME_INPUT_LOCATOR);
    }

    get passwordInput() {
        return $(this.PASSWORD_INPUT_LOCATOR);
    }

    get loginBtn() {
        return $(this.LOGIN_BTN_LOCATOR);
    }

    async login(username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginBtn.click();
    }
}

module.exports = new LoginPage();
