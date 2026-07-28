class HeaderComponent {
    get cartBadge() {
        return $('//*[@class="shopping_cart_badge"]');
    }
}

module.exports = HeaderComponent;
