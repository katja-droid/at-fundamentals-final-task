const BasePage = require('./base.page');
const HeaderComponent = require('../components/header.component');

class InventoryPage extends BasePage {
    constructor() {
        super('/inventory.html');
        this.header = new HeaderComponent();
    }

    get itemPrices() {
        return $$('//*[@class="inventory_item_price"]');
    }

    get sortDropdown() {
        return $('//*[@class="product_sort_container"]');
    }

    async selectSort(text) {
        const dropdown = await this.sortDropdown;
        await dropdown.click();
        const option = await dropdown.$(`.//*[text()="${text}"]`);
        await option.click();
    }

    async addToCartByItemName(itemName) {
        const addBtn = await $(`//div[text()="${itemName}"]/ancestor::div[@class="inventory_item"]//button`);
        await addBtn.click();
    }

    async removeFromCartByItemName(itemName) {
        const removeBtn = await $(`//div[text()="${itemName}"]/ancestor::div[@class="inventory_item"]//button[text()="Remove"]`);
        await removeBtn.click();
    }
}

module.exports = new InventoryPage();
