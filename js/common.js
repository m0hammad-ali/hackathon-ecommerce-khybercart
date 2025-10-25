// Shared functions for all pages

// Navbar scroll effect
function setupNavbarScrollEffect() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
}

// Cart functions
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : {};
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEls = document.querySelectorAll('#cart-count');
    
    cartCountEls.forEach(el => {
        el.textContent = totalItems;
        if (totalItems > 0) {
            el.classList.add('bg-danger');
            el.classList.remove('bg-primary');
        } else {
            el.classList.add('bg-primary');
            el.classList.remove('bg-danger');
        }
    });
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Modal utility functions
function showModal(title, message, type = 'info') {
    const modal = new bootstrap.Modal(document.getElementById('customModal'));
    const modalTitle = document.getElementById('customModalLabel');
    const modalBody = document.getElementById('customModalBody');
    
    modalTitle.textContent = title;
    modalBody.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    
    modal.show();
}

function showConfirmation(message, callback) {
    const modal = new bootstrap.Modal(document.getElementById('confirmationModal'));
    const modalBody = document.getElementById('confirmationModalBody');
    const confirmButton = document.getElementById('confirmActionButton');
    
    modalBody.innerHTML = `<p>${message}</p>`;
    
    // Remove any existing event listeners
    const newConfirmButton = confirmButton.cloneNode(true);
    confirmButton.parentNode.replaceChild(newConfirmButton, confirmButton);
    
    // Add new event listener
    document.getElementById('confirmActionButton').addEventListener('click', function() {
        callback();
        modal.hide();
    });
    
    modal.show();
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    setupNavbarScrollEffect();
});

// Export functions for use in other scripts
window.cartFunctions = {
    getCart,
    updateCartCount,
    saveCart,
    showModal,
    showConfirmation,
    setupNavbarScrollEffect
};