const { pages } = require('../po');
const { itemsToAdd, itemToRemove } = require('../../data/items.provider');
const logger = require('@wdio/logger').default('InventoryTests');

describe('Inventory Logic Flow', () => {
    beforeEach(async () => {
        await pages('login').open();
        await pages('login').login('standard_user', 'secret_sauce');
        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('inventory.html'),
            { timeout: 5000, timeoutMsg: 'Expected to be on the inventory page after login' }
        );
    });

    it('Scenario: Sorting Validation (Price low to high)', async () => {
        logger.info('Selecting sort option: Price (low to high)');
        await pages('inventory').selectSort('Price (low to high)');

        const priceElements = await pages('inventory').itemPrices;
        const prices = [];

        for (const el of priceElements) {
            const text = await el.getText();
            const price = parseFloat(text.replace('$', ''));
            prices.push(price);
        }

        const sortedPrices = [...prices].sort((a, b) => a - b);

        logger.info(`Extracted prices from UI: ${prices.join(', ')}`);
        logger.info(`Expected sorted logic: ${sortedPrices.join(', ')}`);

        expect(prices).toEqual(sortedPrices);
    });

    it('Scenario: Cart State Logic', async () => {
        for (const item of itemsToAdd) {
            logger.info(`Adding to cart: ${item}`);
            await pages('inventory').addToCartByItemName(item);
        }

        const cartBadge = await pages('inventory').header.cartBadge;
        await expect(cartBadge).toHaveText(itemsToAdd.length.toString());

        logger.info(`Removing from cart: ${itemToRemove}`);
        await pages('inventory').removeFromCartByItemName(itemToRemove);

        const remainingQuantity = itemsToAdd.length - 1;
        await expect(cartBadge).toHaveText(remainingQuantity.toString());
    });
});
