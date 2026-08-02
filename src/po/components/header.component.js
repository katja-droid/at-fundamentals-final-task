class HeaderComponent {
    CART_BADGE_LOCATOR = '//*[@class="shopping_cart_badge"]';

    get cartBadge() {
        return $(this.CART_BADGE_LOCATOR);
    }
}

module.exports = HeaderComponent;
