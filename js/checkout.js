document.addEventListener('DOMContentLoaded', function() {
    displayOrderSummary();
    
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const address = document.getElementById('address').value;
            const city = document.getElementById('city').value;
            const state = document.getElementById('state').value;
            const zip = document.getElementById('zip').value;
            const paymentType = document.getElementById('payment-type').value;
            
            // Simple validation
            if (!name || !email || !address || !city || !state || !zip || !paymentType) {
                window.cartFunctions.showModal('Validation Error', 'Please fill in all required fields.', 'warning');
                return;
            }
            
            // Show success message and clear cart
            window.cartFunctions.showModal('Success', 'Order placed successfully! Thank you for your purchase.', 'success');
            
            // Clear cart from localStorage
            localStorage.removeItem('cart');
            
            // Update cart count across all pages
            if (window.cartFunctions && typeof window.cartFunctions.updateCartCount === 'function') {
                window.cartFunctions.updateCartCount();
            }
            
            // Redirect to home page after delay
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 2000);
        });
    }
});

function displayOrderSummary() {
    const cart = window.cartFunctions.getCart();
    const orderItemsContainer = document.getElementById('order-items');
    const orderTotalEl = document.getElementById('order-total');
    const orderSubtotalEl = document.getElementById('order-subtotal');
    const orderTaxEl = document.getElementById('order-tax');
    
    if (!orderItemsContainer || !orderTotalEl || !orderSubtotalEl || !orderTaxEl) return;
    
    if (Object.keys(cart).length === 0) {
        orderItemsContainer.innerHTML = '<div class="text-center py-3"><p class="text-muted mb-0">Your cart is empty.</p></div>';
        orderTotalEl.textContent = '0.00';
        orderSubtotalEl.textContent = '$0.00';
        orderTaxEl.textContent = '$0.00';
        return;
    }
    
    let subtotal = 0;
    let orderItemsHTML = '';
    
    for (const productId in cart) {
        const item = cart[productId];
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        orderItemsHTML += 
            '<div class="order-item animate__animated animate__fadeInUp mb-3">' +
            '<div class="d-flex align-items-center">' +
            '<img src="' + item.image + '" class="order-img me-3 rounded" alt="' + item.title + '">' +
            '<div class="flex-grow-1">' +
            '<h6 class="mb-0">' + item.title + '</h6>' +
            '<small class="text-muted">Qty: ' + item.quantity + '</small>' +
            '</div>' +
            '<div class="text-end">' +
            '<p class="mb-0 fw-bold">$' + itemTotal.toFixed(2) + '</p>' +
            '</div>' +
            '</div>' +
            '</div>';
    }
    
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;
    
    // Populate order items directly (already in scrollable container from HTML)
    orderItemsContainer.innerHTML = orderItemsHTML;
    orderSubtotalEl.textContent = '$' + subtotal.toFixed(2);
    orderTaxEl.textContent = '$' + tax.toFixed(2);
    orderTotalEl.textContent = total.toFixed(2);
}