const BasePage = require('./base.page');

class LoginPage extends BasePage {
    constructor() {
        super('/');
    }

    get usernameInput() {
        return $('//input[@placeholder="Username"]');
    }

    get passwordInput() {
        return $('//input[@placeholder="Password"]');
    }

    get loginBtn() {
        return $('//input[@value="Login"]');
    }

    async login(username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginBtn.click();
    }
}

module.exports = new LoginPage();
