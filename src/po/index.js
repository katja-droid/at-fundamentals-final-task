const login = require('./pages/login.page');
const inventory = require('./pages/inventory.page');

/**
 * @param {'login' | 'inventory'} name
 * @returns {any}
 */
function pages(name) {
    const items = {
        login,
        inventory
    };
    return items[name];
}

module.exports = {
    pages
};
