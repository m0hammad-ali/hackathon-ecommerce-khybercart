const API_URL = 'https://fakestoreapi.com/products'; 
const productListEl = document.getElementById('product-list');
const searchInput = document.getElementById('searchInput');
const priceFilter = document.getElementById('priceFilter');
const loadingSpinnerEl = document.getElementById('loadingSpinner');
const noProductsEl = document.getElementById('no-products');
let allProducts = [];

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    window.cartFunctions.updateCartCount(); // Use common function
});

async function fetchProducts() {
    loadingSpinnerEl.classList.remove('d-none');
    productListEl.innerHTML = '';
    noProductsEl.classList.add('d-none');
    
    try {
        const response = await fetch(API_URL);
        allProducts = await response.json();
        
        renderProducts(allProducts);
    } catch (error) {
        console.error('Error fetching products:', error);
        loadingSpinnerEl.classList.add('d-none');
        productListEl.innerHTML = '<div class="col-12"><div class="alert alert-danger text-center">Failed to load products. Please try again later.</div></div>';
    }
}

function renderProducts(products) {
    loadingSpinnerEl.classList.add('d-none');
    
    if (products.length === 0) {
        noProductsEl.classList.remove('d-none');
        productListEl.innerHTML = '';
        return;
    }
    
    noProductsEl.classList.add('d-none');
    productListEl.innerHTML = '';
    
    products.forEach(product => {
        const productCard = 
            '<div class="col-lg-3 col-md-4 col-sm-6 animate__animated animate__fadeInUp">' +
            '<div class="card product-card h-100">' +
            '<img src="' + product.image + '" class="card-img-top product-img" alt="' + product.title + '" style="cursor: pointer;" onclick="openProductModal(' + JSON.stringify(product).replace(/"/g, '&quot;') + ')">' +
            '<div class="card-body d-flex flex-column">' +
            '<h5 class="card-title product-title" style="cursor: pointer;" onclick="openProductModal(' + JSON.stringify(product).replace(/"/g, '&quot;') + ')">' + product.title + '</h5>' +
            '<p class="card-text price-tag mt-auto">$' + product.price.toFixed(2) + '</p>' +
            '<p class="text-muted small"><i class="fas fa-tag me-1"></i>' + product.category + '</p>' +
            '</div>' +
            '<div class="card-footer bg-transparent border-0">' +
            '<div class="d-grid gap-2">' +
            '<button class="btn btn-primary" onclick="addToCart(' + product.id + ')">' +
            '<i class="fas fa-cart-plus me-1"></i> Add to Cart' +
            '</button>' +
            '<button class="btn btn-outline-secondary" onclick="viewProductDetails(' + JSON.stringify(product).replace(/"/g, '&quot;') + ')">' +
            '<i class="fas fa-eye me-1"></i> View Details' +
            '</button>' +
            '</div>' +
            '</div>' +
            '</div>' +
            '</div>';
        productListEl.innerHTML += productCard;
    });
}

// Filter products based on search and price filter
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedPriceFilter = priceFilter.value;
    
    let filteredProducts = allProducts;
    
    // Filter by search term (title)
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.title.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filter by price category
    if (selectedPriceFilter !== 'all') {
        switch(selectedPriceFilter) {
            case '0-50':
                filteredProducts = filteredProducts.filter(product => product.price < 50);
                break;
            case '50-100':
                filteredProducts = filteredProducts.filter(product => product.price >= 50 && product.price < 100);
                break;
            case '100-200':
                filteredProducts = filteredProducts.filter(product => product.price >= 100 && product.price < 200);
                break;
            case '200+':
                filteredProducts = filteredProducts.filter(product => product.price >= 200);
                break;
        }
    }
    
    renderProducts(filteredProducts);
}

// Add event listeners for search, price filter
searchInput.addEventListener('input', filterProducts);
priceFilter.addEventListener('change', filterProducts);

function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    const cart = window.cartFunctions.getCart();
    const cartItem = cart[productId];

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart[productId] = {
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        };
    }

    window.cartFunctions.saveCart(cart);
    
    // Show success feedback
    const allAddToCartBtns = document.querySelectorAll('button[onclick="addToCart(' + productId + ')"]');
    allAddToCartBtns.forEach(btn => {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check me-1"></i> Added!';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 2000);
    });
}

function resetFilters() {
    searchInput.value = '';
    priceFilter.value = 'all';
    renderProducts(allProducts);
}

function viewProductDetails(product) {
    // Open the product detail modal with the product information
    openProductModal(product);
}

function openProductModal(product) {
    // Set modal content
    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductTitle').textContent = product.title;
    document.getElementById('modalProductPrice').textContent = '$' + product.price.toFixed(2);
    document.getElementById('modalProductCategory').textContent = product.category;
    document.getElementById('modalProductDescription').textContent = product.description || 'No description available';
    document.getElementById('modalProductRating').textContent = product.rating ? product.rating.count : '0';
    
    // Set the add to cart button to add this specific product
    const addToCartBtn = document.getElementById('modalAddToCartBtn');
    addToCartBtn.onclick = function() {
        addToCart(product.id);
        window.cartFunctions.showModal('Success', product.title + ' added to your cart!', 'success');
        bootstrap.Modal.getInstance(document.getElementById('productDetailModal')).hide();
    };
    
    // Show the modal
    const productDetailModal = new bootstrap.Modal(document.getElementById('productDetailModal'));
    productDetailModal.show();
}