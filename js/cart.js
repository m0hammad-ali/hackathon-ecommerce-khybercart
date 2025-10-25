// Cart page specific functions
function loadCartItems() {
    try {
        const cart = window.cartFunctions.getCart();
        const cartItemsContainer = document.getElementById('cart-items');
        const emptyCartMessage = document.getElementById('empty-cart-message');
        const cartMainContent = document.getElementById('cart-main-content');
        const itemCountEl = document.getElementById('item-count');
        const itemCountBadgeEl = document.getElementById('item-count-badge');
        const totalAmount = document.getElementById('total-amount');
        const subtotalAmount = document.getElementById('subtotal-amount');
        const taxAmount = document.getElementById('tax-amount');
        
        if (Object.keys(cart).length === 0) {
            // Hide cart items and show only empty cart message
            cartItemsContainer.innerHTML = '';
            cartMainContent.classList.add('d-none');
            emptyCartMessage.classList.remove('d-none');
            itemCountEl.textContent = '0';
            itemCountBadgeEl.textContent = '0';
            return;
        }
        
        // Hide empty cart message and show cart items
        emptyCartMessage.classList.add('d-none');
        cartMainContent.classList.remove('d-none');
        cartItemsContainer.innerHTML = '';
        
        let totalPrice = 0;
        let totalItems = 0;
        
        for (const productId in cart) {
            const item = cart[productId];
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;
            totalItems += item.quantity;
            
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'row cart-item p-4 mb-4 align-items-center animate__animated animate__fadeInUp g-3';
            cartItemElement.innerHTML = 
                '<div class="col-md-2">' +
                '<img src="' + item.image + '" alt="' + item.title + '" class="cart-img w-100">' +
                '</div>' +
                '<div class="col-md-4">' +
                '<h5 class="mb-1">' + item.title + '</h5>' +
                '<p class="text-muted small mb-0"><i class="fas fa-tag me-1"></i>' + (item.category || 'General') + '</p>' +
                '</div>' +
                '<div class="col-md-2">' +
                '<p class="mb-0 fw-bold price-tag">$' + item.price.toFixed(2) + '</p>' +
                '</div>' +
                '<div class="col-md-2 d-flex align-items-center">' +
                '<button class="btn btn-outline-primary btn-sm" onclick="updateQuantity(' + item.id + ', -1)" title="Decrease quantity">' +
                '<i class="fas fa-minus"></i>' +
                '</button>' +
                '<span class="mx-3 fs-5 fw-bold">' + item.quantity + '</span>' +
                '<button class="btn btn-outline-primary btn-sm" onclick="updateQuantity(' + item.id + ', 1)" title="Increase quantity">' +
                '<i class="fas fa-plus"></i>' +
                '</button>' +
                '</div>' +
                '<div class="col-md-2 text-end">' +
                '<p class="mb-0 fw-bold price-tag">$' + itemTotal.toFixed(2) + '</p>' +
                '<button class="btn btn-outline-danger btn-sm mt-2 w-100" onclick="removeFromCart(' + item.id + ')" title="Remove item">' +
                '<i class="fas fa-trash me-1"></i>Remove' +
                '</button>' +
                '</div>';
            
            cartItemsContainer.appendChild(cartItemElement);
        }
        
        // Calculate and display totals
        const subtotal = totalPrice;
        const tax = subtotal * 0.08; // 8% tax
        const total = subtotal + tax;
        
        subtotalAmount.textContent = '$' + subtotal.toFixed(2);
        taxAmount.textContent = '$' + tax.toFixed(2);
        totalAmount.textContent = total.toFixed(2);
        itemCountEl.textContent = totalItems;
        itemCountBadgeEl.textContent = totalItems;
        
        window.cartFunctions.updateCartCount();
    } catch (error) {
        console.error('Error loading cart items:', error);
        document.getElementById('cart-items').innerHTML = '<div class="col-12"><div class="alert alert-danger text-center">Error loading cart items. Please try refreshing the page.</div></div>';
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems(); // Refresh the cart display
    } catch (error) {
        console.error('Error saving cart to localStorage:', error);
        window.cartFunctions.showModal('Error', 'There was an error saving your cart. Please try again.', 'danger');
    }
}

function updateQuantity(productId, change) {
    try {
        const cart = window.cartFunctions.getCart();
        if (cart[productId]) {
            cart[productId].quantity += change;
            
            if (cart[productId].quantity <= 0) {
                window.cartFunctions.showConfirmation("Do you want to remove this item from your cart?", function() {
                    delete cart[productId];
                    saveCart(cart);
                });
                return;
            }
            
            saveCart(cart);
        }
    } catch (error) {
        console.error('Error updating cart quantity:', error);
        window.cartFunctions.showModal('Error', 'There was an error updating your cart. Please try again.', 'danger');
    }
}

function removeFromCart(productId) {
    try {
        window.cartFunctions.showConfirmation("Are you sure you want to remove this item from your cart?", function() {
            const cart = window.cartFunctions.getCart();
            delete cart[productId];
            saveCart(cart);
        });
    } catch (error) {
        console.error('Error removing item from cart:', error);
        window.cartFunctions.showModal('Error', 'There was an error removing the item from your cart. Please try again.', 'danger');
    }
}

// Initialize cart when page loads
document.addEventListener('DOMContentLoaded', function() {
    try {
        loadCartItems();
        window.cartFunctions.updateCartCount();
    } catch (error) {
        console.error('Error initializing cart:', error);
        const cartItemsContainer = document.getElementById('cart-items');
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = '<div class="col-12"><div class="alert alert-danger text-center">Error loading cart. Please try refreshing the page.</div></div>';
        }
    }
});