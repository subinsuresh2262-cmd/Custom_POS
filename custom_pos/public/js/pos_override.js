console.log("POS override loaded ✅");

frappe.after_ajax(() => {

    if (!erpnext?.PointOfSale?.ItemCart) return;

    // Remove Add Discount section
    erpnext.PointOfSale.ItemCart.prototype.make_cart_totals_section = function () {

        this.$totals_section = this.$component.find(".cart-totals-section");

        this.$totals_section.empty();

        this.$totals_section.append(
            `<div class="item-qty-total-container">
                <div>${__("Total Quantity")}</div>
                <div>0</div>
            </div>
            <div class="net-total-container">
                <div>${__("Net Total")}</div>
                <div>0.00</div>
            </div>
            <div class="taxes-container"></div>
            <div class="grand-total-container">
                <div>${__("Grand Total")}</div>
                <div>0.00</div>
            </div>
            <div class="checkout-btn">${__("Checkout")}</div>`
        );

        this.$add_discount_elem = null;
    };

    // Block discount input
    erpnext.PointOfSale.ItemCart.prototype.show_discount_control = function () {
        return;
    };

});
