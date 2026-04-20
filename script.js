// Product Data
const products = [
    {
        id: 1,
        name: "Classic Engraved Keychain",
        price: 15.99,
        originalPrice: 19.99,
        description: "Elegant classic design with custom engraving option",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg"],
        variants: {
            material: ["Brass", "Stainless Steel", "Aluminum"],
            finish: ["Polished", "Matte", "Brushed"]
        }
    },
    {
        id: 2,
        name: "Heart Shaped Keychain",
        price: 18.99,
        originalPrice: 24.99,
        description: "Romantic heart-shaped keychain perfect for gifts",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg", "main-image-5.jpeg", "main-image-6.jpeg", "main-image-7.jpeg", "main-image-8.jpeg", "main-image-9.jpeg", "main-image-10.jpeg"],
        variants: {
            material: ["Silver Plated", "Gold Plated", "Rose Gold"],
            size: ["Small", "Medium", "Large"]
        }
    },
    {
        id: 3,
        name: "Custom Photo Keychain",
        price: 22.99,
        originalPrice: 29.99,
        description: "Personalized with your favorite photo",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg", "main-image-5.jpeg", "main-image-6.jpeg", "main-image-7.jpeg", "main-image-8.jpeg", "main-image-9.jpeg"],
        variants: {
            shape: ["Circle", "Square", "Rectangle"],
            frame: ["Silver", "Gold", "Black"]
        }
    },
    {
        id: 4,
        name: "Leather Keychain with Engraving",
        price: 16.99,
        originalPrice: 21.99,
        description: "Premium leather with laser engraving",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg", "main-image-5.jpeg", "main-image-6.jpeg", "main-image-7.jpeg", "main-image-8.jpeg", "main-image-9.jpeg"],
        variants: {
            color: ["Brown", "Black", "Tan"],
            hardware: ["Silver", "Gold", "Bronze"]
        }
    },
    {
        id: 5,
        name: "Minimalist Bar Keychain",
        price: 14.99,
        originalPrice: 18.99,
        description: "Simple and elegant bar design",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg", "main-image-5.jpeg", "main-image-6.jpeg", "main-image-7.jpeg", "main-image-8.jpeg", "main-image-9.jpeg"],
        variants: {
            length: ["2 inch", "3 inch", "4 inch"],
            thickness: ["Thin", "Standard", "Thick"]
        }
    },
    {
        id: 6,
        name: "Multi-Tool Keychain",
        price: 25.99,
        originalPrice: 32.99,
        description: "Functional keychain with built-in tools",
        images: ["main-image-1.jpeg", "main-image-2.jpeg", "main-image-3.jpeg", "main-image-4.jpeg", "main-image-5.jpeg", "main-image-6.jpeg", "main-image-7.jpeg", "main-image-8.jpeg", "main-image-9.jpeg"],
        variants: {
            tools: ["Bottle Opener", "Screwdriver", "Wrench"],
            color: ["Black", "Silver", "Red"]
        }
    }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    loadFeaturedProducts();
    loadAllProducts();
    setupEventListeners();
});

// Load featured products on home page
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;
    
    const featuredProducts = products.slice(0, 3);
    featuredContainer.innerHTML = '';
    
    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);
        featuredContainer.appendChild(productCard);
    });
}

// Load all products on products page
function loadAllProducts() {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;
    
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4 fade-in';
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    col.innerHTML = `
        <div class="card product-card h-100">
            <div class="product-image">
                <img src="Product/${product.id}/${product.images[0]}" alt="${product.name}">
                ${discount > 0 ? `<span class="badge-sale">${discount}% OFF</span>` : ''}
            </div>
            <div class="card-body d-flex flex-column">
                <h5 class="product-title">${product.name}</h5>
                <p class="text-muted flex-grow-1">${product.description}</p>
                <div class="product-price mb-3">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
                <div class="d-flex gap-2">
                    <button class="btn btn-primary btn-sm flex-fill" onclick="addToCart(${product.id})">
                        <i class="bi bi-cart-plus me-1"></i>Add to Cart
                    </button>
                    <a href="product-detail.html?id=${product.id}" class="btn btn-outline-primary btn-sm">
                        <i class="bi bi-eye"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

// Add product to cart
function addToCart(productId, quantity = 1, variants = {}) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => 
        item.id === productId && 
        JSON.stringify(item.variants) === JSON.stringify(variants)
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity,
            variants: variants
        });
    }
    
    saveCart();
    updateCartCount();
    showToast('Product added to cart!', 'success');
}

// Remove item from cart
function removeFromCart(productId, variants = {}) {
    cart = cart.filter(item => 
        !(item.id === productId && JSON.stringify(item.variants) === JSON.stringify(variants))
    );
    saveCart();
    updateCartCount();
    loadCartItems();
    showToast('Product removed from cart', 'info');
}

// Update cart item quantity
function updateCartQuantity(productId, quantity, variants = {}) {
    const item = cart.find(item => 
        item.id === productId && JSON.stringify(item.variants) === JSON.stringify(variants)
    );
    
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId, variants);
        } else {
            item.quantity = quantity;
            saveCart();
            loadCartItems();
        }
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart count in navigation
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
}

// Load cart items on cart page
function loadCartItems() {
    const cartContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="bi bi-cart-x" style="font-size: 4rem; color: #ccc;"></i>
                <h4 class="mt-3">Your cart is empty</h4>
                <p class="text-muted">Add some products to get started!</p>
                <a href="products.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        
        if (cartSummary) {
            cartSummary.innerHTML = `
                <h4>Cart Summary</h4>
                <hr>
                <div class="d-flex justify-content-between mb-3">
                    <span>Subtotal:</span>
                    <span>$0.00</span>
                </div>
                <div class="d-flex justify-content-between mb-3">
                    <span>Shipping:</span>
                    <span>$0.00</span>
                </div>
                <div class="d-flex justify-content-between mb-3">
                    <span>Tax:</span>
                    <span>$0.00</span>
                </div>
                <hr>
                <div class="d-flex justify-content-between mb-4">
                    <strong>Total:</strong>
                    <strong>$0.00</strong>
                </div>
                <button class="btn btn-primary w-100" disabled>Checkout</button>
            `;
        }
        return;
    }
    
    let cartHTML = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const variantText = Object.entries(item.variants)
            .map(([key, value]) => `${key}: ${value}`)
            .join(', ');
        
        cartHTML += `
            <div class="cart-item d-flex gap-3 align-items-center">
                <img src="Product/${item.id}/${item.images[0]}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h5 class="mb-1">${item.name}</h5>
                    ${variantText ? `<p class="text-muted small mb-1">${variantText}</p>` : ''}
                    <div class="product-price">$${item.price}</div>
                </div>
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1}, ${JSON.stringify(item.variants).replace(/"/g, '&quot;')})">
                        <i class="bi bi-dash"></i>
                    </button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateCartQuantity(${item.id}, parseInt(this.value), ${JSON.stringify(item.variants).replace(/"/g, '&quot;')})">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1}, ${JSON.stringify(item.variants).replace(/"/g, '&quot;')})">
                        <i class="bi bi-plus"></i>
                    </button>
                </div>
                <div class="cart-item-price">$${itemTotal.toFixed(2)}</div>
                <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id}, ${JSON.stringify(item.variants).replace(/"/g, '&quot;')})">
                    <i class="bi bi-trash"></i>
                </button>
            </div>
        `;
    });
    
    const shipping = subtotal > 50 ? 0 : 5.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    cartContainer.innerHTML = cartHTML;
    
    if (cartSummary) {
        cartSummary.innerHTML = `
            <h4>Cart Summary</h4>
            <hr>
            <div class="d-flex justify-content-between mb-3">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="d-flex justify-content-between mb-3">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="d-flex justify-content-between mb-3">
                <span>Tax:</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between mb-4">
                <strong>Total:</strong>
                <strong>$${total.toFixed(2)}</strong>
            </div>
            <button class="btn btn-primary w-100" onclick="proceedToCheckout()">Proceed to Checkout</button>
            <p class="text-muted small text-center mt-2">Free shipping on orders over $50!</p>
        `;
    }
}

// Load product detail page
function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) return;
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Update page title
    document.title = `${product.name} - Lumi Craft Studio Gift LLC`;
    
    // Load product images
    const mainImage = document.getElementById('main-image');
    const thumbnailList = document.getElementById('thumbnail-list');
    const productName = document.getElementById('product-name');
    const productPrice = document.getElementById('product-price');
    const productDescription = document.getElementById('product-description');
    
    if (mainImage && thumbnailList) {
        mainImage.src = `Product/${product.id}/${product.images[0]}`;
        
        thumbnailList.innerHTML = '';
        product.images.forEach((image, index) => {
            const thumbnail = document.createElement('div');
            thumbnail.className = `thumbnail ${index === 0 ? 'active' : ''}`;
            thumbnail.onclick = () => changeMainImage(image, thumbnail);
            thumbnail.innerHTML = `<img src="Product/${product.id}/${image}" alt="${product.name} ${index + 1}">`;
            thumbnailList.appendChild(thumbnail);
        });
    }
    
    if (productName) productName.textContent = product.name;
    if (productPrice) {
        productPrice.innerHTML = `
            <span class="current-price">$${product.price}</span>
            ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
        `;
    }
    if (productDescription) productDescription.textContent = product.description;
    
    // Load variants
    const variantsContainer = document.getElementById('product-variants');
    if (variantsContainer) {
        let variantsHTML = '';
        
        Object.entries(product.variants).forEach(([key, values]) => {
            variantsHTML += `
                <div class="variant-option">
                    <label>${key.charAt(0).toUpperCase() + key.slice(1)}:</label>
                    <div class="variant-buttons">
                        ${values.map(value => `
                            <button class="variant-btn" data-variant="${key}" data-value="${value}" onclick="selectVariant(this)">
                                ${value}
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        });
        
        variantsContainer.innerHTML = variantsHTML;
    }
    
    // Setup add to cart button
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.onclick = () => {
            const quantity = parseInt(document.getElementById('quantity-input').value);
            const variants = getSelectedVariants();
            addToCart(productId, quantity, variants);
        };
    }
}

// Change main image in product gallery
function changeMainImage(imageSrc, thumbnailElement) {
    const mainImage = document.getElementById('main-image');
    if (mainImage) {
        mainImage.src = `Product/${getCurrentProductId()}/${imageSrc}`;
        
        // Update active thumbnail
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.classList.remove('active');
        });
        thumbnailElement.classList.add('active');
    }
}

// Get current product ID from URL
function getCurrentProductId() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id'));
}

// Select variant option
function selectVariant(button) {
    const variantType = button.dataset.variant;
    
    // Remove active class from other buttons of same type
    document.querySelectorAll(`[data-variant="${variantType}"]`).forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Add active class to clicked button
    button.classList.add('selected');
}

// Get selected variants
function getSelectedVariants() {
    const variants = {};
    document.querySelectorAll('.variant-btn.selected').forEach(btn => {
        variants[btn.dataset.variant] = btn.dataset.value;
    });
    return variants;
}

// Setup event listeners
function setupEventListeners() {
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            showToast('Thank you for subscribing!', 'success');
            this.reset();
        });
    }
    
    // Quantity controls
    const quantityButtons = document.querySelectorAll('.quantity-btn');
    quantityButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('.quantity-input');
            const currentValue = parseInt(input.value);
            
            if (this.classList.contains('increase')) {
                input.value = currentValue + 1;
            } else if (this.classList.contains('decrease') && currentValue > 1) {
                input.value = currentValue - 1;
            }
        });
    });
}

// Show toast notification
function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `custom-toast toast-${type} fade-in`;
    
    const icon = type === 'success' ? 'check-circle-fill' : 
                 type === 'error' ? 'x-circle-fill' : 'info-circle-fill';
    
    toast.innerHTML = `
        <i class="bi bi-${icon}"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Create toast container
function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// Proceed to checkout
function proceedToCheckout() {
    showToast('Redirecting to checkout...', 'info');
    // In a real application, this would redirect to a checkout page
    setTimeout(() => {
        alert('Checkout functionality would be implemented here. This is a demo.');
    }, 1000);
}

// Search functionality
function searchProducts(query) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    
    const productsContainer = document.getElementById('products-container');
    if (productsContainer) {
        productsContainer.innerHTML = '';
        
        if (filteredProducts.length === 0) {
            productsContainer.innerHTML = `
                <div class="text-center py-5">
                    <i class="bi bi-search" style="font-size: 4rem; color: #ccc;"></i>
                    <h4 class="mt-3">No products found</h4>
                    <p class="text-muted">Try searching with different keywords</p>
                </div>
            `;
        } else {
            filteredProducts.forEach(product => {
                const productCard = createProductCard(product);
                productsContainer.appendChild(productCard);
            });
        }
    }
}

// Filter products
function filterProducts(category) {
    // This would be expanded based on actual product categories
    const filteredProducts = category === 'all' ? products : products;
    
    const productsContainer = document.getElementById('products-container');
    if (productsContainer) {
        productsContainer.innerHTML = '';
        filteredProducts.forEach(product => {
            const productCard = createProductCard(product);
            productsContainer.appendChild(productCard);
        });
    }
}

// Sort products
function sortProducts(sortBy) {
    let sortedProducts = [...products];
    
    switch(sortBy) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            sortedProducts = products;
    }
    
    const productsContainer = document.getElementById('products-container');
    if (productsContainer) {
        productsContainer.innerHTML = '';
        sortedProducts.forEach(product => {
            const productCard = createProductCard(product);
            productsContainer.appendChild(productCard);
        });
    }
}

// Initialize page-specific functions
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the product detail page
    if (window.location.pathname.includes('product-detail.html')) {
        loadProductDetail();
    }
    
    // Check if we're on the cart page
    if (window.location.pathname.includes('cart.html')) {
        loadCartItems();
    }
    
    // Initialize search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchProducts(this.value);
        });
    }
    
    // Initialize filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterProducts(this.dataset.filter);
        });
    });
    
    // Initialize sort functionality
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProducts(this.value);
        });
    }
});
