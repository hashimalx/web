// Products Data with Optimized Images
const products = [
    {
        id: 1,
        title: "Classic Blue Jeans",
        category: "men",
        gender: "male",
        color: "blue",
        price: 4500,
        originalPrice: 5500,
        description: "Classic straight fit blue jeans made from premium denim. Perfect for everyday wear.",
        badge: "BESTSELLER",
        featured: true,
        sizes: ["28", "30", "32", "34", "36"],
        images: [
            "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=60"
        ]
    },
    {
        id: 2,
        title: "Slim Fit Black Jeans",
        category: "men",
        gender: "male",
        color: "black",
        price: 5200,
        originalPrice: 6200,
        description: "Modern slim fit black jeans with stretch for maximum comfort.",
        badge: "NEW",
        featured: true,
        sizes: ["30", "32", "34", "36"],
        images: [
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1542272454315-4c01d7c3e2d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 3,
        title: "Women's Skinny Jeans",
        category: "women",
        gender: "female",
        color: "blue",
        price: 4800,
        originalPrice: 5800,
        description: "Comfortable skinny jeans designed specifically for women's fit.",
        badge: "POPULAR",
        featured: true,
        sizes: ["S", "M", "L", "XL"],
        images: [
            "https://images.unsplash.com/photo-1544441893-675973e31985?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1517438476312-10d79c796509?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 4,
        title: "Vintage Washed Jeans",
        category: "classic",
        gender: "unisex",
        color: "light",
        price: 5900,
        originalPrice: 6900,
        description: "Vintage washed jeans with a distressed look for a classic style.",
        badge: "CLASSIC",
        featured: true,
        sizes: ["28", "30", "32", "34"],
        images: [
            "https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1544441893-675973e31985?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 5,
        title: "Premium Dark Denim",
        category: "premium",
        gender: "unisex",
        color: "dark",
        price: 7500,
        originalPrice: 8500,
        description: "Premium dark denim jeans with superior fabric and craftsmanship.",
        badge: "PREMIUM",
        featured: true,
        sizes: ["30", "32", "34", "36", "38"],
        images: [
            "https://images.unsplash.com/photo-1542272454315-4c01d7c3e2d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 6,
        title: "Women's High-Waist Jeans",
        category: "women",
        gender: "female",
        color: "black",
        price: 5400,
        originalPrice: 6400,
        description: "Flattering high-waist jeans for a modern feminine silhouette.",
        badge: "TRENDING",
        featured: false,
        sizes: ["S", "M", "L"],
        images: [
            "https://images.unsplash.com/photo-1517438476312-10d79c796509?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1544441893-675973e31985?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1542272454315-4c01d7c3e2d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 7,
        title: "Men's Relaxed Fit",
        category: "men",
        gender: "male",
        color: "gray",
        price: 4200,
        originalPrice: 5200,
        description: "Relaxed fit jeans for maximum comfort without sacrificing style.",
        badge: "COMFORT",
        featured: false,
        sizes: ["32", "34", "36", "38"],
        images: [
            "https://images.unsplash.com/photo-1511192336575-5a79af67a629?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 8,
        title: "Women's Boyfriend Jeans",
        category: "women",
        gender: "female",
        color: "light",
        price: 5100,
        originalPrice: 6100,
        description: "Casual boyfriend-style jeans with a relaxed, comfortable fit.",
        badge: "CASUAL",
        featured: false,
        sizes: ["S", "M", "L"],
        images: [
            "https://images.unsplash.com/photo-1525441273400-056e9c7517b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1544441893-675973e31985?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1517438476312-10d79c796509?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 9,
        title: "Men's Carpenter Jeans",
        category: "men",
        gender: "male",
        color: "blue",
        price: 5800,
        originalPrice: 6800,
        description: "Durable carpenter jeans with utility pockets and reinforced stitching.",
        badge: "UTILITY",
        featured: false,
        sizes: ["30", "32", "34", "36"],
        images: [
            "https://images.unsplash.com/photo-1511516211235-d38d4e0b7c04?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 10,
        title: "Women's Flared Jeans",
        category: "women",
        gender: "female",
        color: "dark",
        price: 6200,
        originalPrice: 7200,
        description: "70s inspired flared jeans for a retro look with modern comfort.",
        badge: "VINTAGE",
        featured: false,
        sizes: ["S", "M", "L"],
        images: [
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1544441893-675973e31985?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1517438476312-10d79c796509?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 11,
        title: "Men's Premium Selvedge",
        category: "premium",
        gender: "male",
        color: "blue",
        price: 8900,
        originalPrice: 9900,
        description: "Premium selvedge denim crafted with traditional techniques.",
        badge: "LUXURY",
        featured: true,
        sizes: ["30", "32", "34", "36"],
        images: [
            "https://images.unsplash.com/photo-1542272454315-4c01d7c3e2d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    },
    {
        id: 12,
        title: "Women's Premium Denim",
        category: "premium",
        gender: "female",
        color: "black",
        price: 8200,
        originalPrice: 9200,
        description: "Luxury women's denim with impeccable fit and finish.",
        badge: "PREMIUM",
        featured: true,
        sizes: ["XS", "S", "M", "L"],
        images: [
            "https://images.unsplash.com/photo-1544441893-675973e31985?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1517438476312-10d79c796509?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1542272454315-4c01d7c3e2d6?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
        ]
    }
];

// Color mapping
const colorMap = {
    blue: "#1e3a8a",
    black: "#000000",
    gray: "#6b7280",
    light: "#93c5fd",
    dark: "#1e40af"
};

// Fallback images
const fallbackImages = {
    1: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%231e3a8a'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    2: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23000000'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    3: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%231e3a8a'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    4: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%2393c5fd'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    5: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%231e40af'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    6: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23000000'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    7: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%236b7280'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    8: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%2393c5fd'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    9: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%231e3a8a'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    10: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%231e40af'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    11: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%231e3a8a'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E",
    12: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23000000'/%3E%3Ctext x='200' y='200' font-size='40' fill='white' text-anchor='middle' dy='.3em'%3E👖%3C/text%3E%3C/svg%3E"
};

// Cart functionality
let cart = JSON.parse(localStorage.getItem('denimCart')) || [];
let cartCount = cart.reduce((total, item) => total + item.quantity, 0);
let currentFilter = 'all';
let currentColorFilter = 'all';
let currentGenderFilter = 'all';
let maxPrice = 20000;

// DOM Elements
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('main-content');
const menuToggle = document.getElementById('menu-toggle');
const closeSidebar = document.getElementById('close-sidebar');
const productsGrid = document.getElementById('productsGrid');
const filterTabs = document.querySelectorAll('.filter-tab');
const categoryItems = document.querySelectorAll('.category-list li');
const colorOptions = document.querySelectorAll('.color-option');
const sortSelect = document.getElementById('sortSelect');
const priceRange = document.getElementById('priceRange');
const currentPrice = document.getElementById('currentPrice');
const productModal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');
const cartBtn = document.getElementById('cart-button');
const cartCountEl = document.querySelector('.cart-count');

// Initialize the website
function init() {
    renderGenderCards();
    renderProducts(getFilteredProducts());
    setupEventListeners();
    updateCartCount();
    updatePriceDisplay();
    
    // Check if we should show cart page
    if (window.location.hash === '#cart') {
        showCartPage();
    }
}

// Render gender filter cards
function renderGenderCards() {
    const genderCardsHTML = `
        <div class="gender-cards-section">
            <div class="section-header">
                <h2>Shop By Gender</h2>
                <p>Explore our collections tailored for men and women</p>
            </div>
            <div class="gender-cards">
                <div class="gender-card male-card" data-gender="male">
                    <div class="gender-card-image">
                        <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Men's Collection" loading="lazy">
                    </div>
                    <div class="gender-card-content">
                        <h3><i class="fas fa-male"></i> Men's Collection</h3>
                        <p>Premium denim for men with perfect fit and style</p>
                        <button class="btn-primary gender-filter-btn" data-gender="male">Shop Men's</button>
                    </div>
                </div>
                <div class="gender-card female-card" data-gender="female">
                    <div class="gender-card-image">
                        <img src="https://images.unsplash.com/photo-1544441893-675973e31985?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Women's Collection" loading="lazy">
                    </div>
                    <div class="gender-card-content">
                        <h3><i class="fas fa-female"></i> Women's Collection</h3>
                        <p>Stylish denim designed for women's comfort</p>
                        <button class="btn-primary gender-filter-btn" data-gender="female">Shop Women's</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Insert after hero section
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.insertAdjacentHTML('afterend', genderCardsHTML);
    }
}

// Safe image loader with error handling
function loadImageWithFallback(imageUrl, productId, element) {
    const img = new Image();
    img.src = imageUrl;
    
    img.onload = function() {
        element.src = imageUrl;
    };
    
    img.onerror = function() {
        element.src = fallbackImages[productId] || fallbackImages[1];
        element.alt = "Product image - loading failed";
    };
}

// Render products to the grid
function renderProducts(productsArray) {
    productsGrid.innerHTML = '';
    
    if (productsArray.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products" style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 48px; color: var(--text-secondary); margin-bottom: 20px;"></i>
                <h3 style="font-size: 24px; margin-bottom: 12px;">No products found</h3>
                <p style="color: var(--text-secondary);">Try adjusting your filters to find what you're looking for.</p>
            </div>
        `;
        return;
    }
    
    productsArray.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.dataset.id = product.id;
        productCard.dataset.gender = product.gender;
        
        const colorName = product.color.charAt(0).toUpperCase() + product.color.slice(1);
        const colorHex = colorMap[product.color] || '#1e3a8a';
        const mainImage = product.images[0];
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${fallbackImages[product.id]}" alt="${product.title}" class="product-img" data-src="${mainImage}" data-id="${product.id}" loading="lazy">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                ${product.gender === 'male' ? `<div class="gender-tag male-tag"><i class="fas fa-male"></i> Men</div>` : ''}
                ${product.gender === 'female' ? `<div class="gender-tag female-tag"><i class="fas fa-female"></i> Women</div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category.toUpperCase()}</div>
                <h3 class="product-title">${product.title}</h3>
                <div>
                    <span class="product-color" style="background-color: ${colorHex};"></span>
                    <span>${colorName}</span>
                </div>
                <div class="product-price">
                    PKR ${product.price.toLocaleString()}
                    ${product.originalPrice ? `<span>PKR ${product.originalPrice.toLocaleString()}</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="btn-secondary add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-outline view-details" data-id="${product.id}">
                        <i class="fas fa-eye"></i> Details
                    </button>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Load images with fallback
    setTimeout(() => {
        document.querySelectorAll('.product-img[data-src]').forEach(img => {
            const imageUrl = img.getAttribute('data-src');
            const productId = img.getAttribute('data-id');
            loadImageWithFallback(imageUrl, productId, img);
        });
    }, 100);
    
    // Add event listeners to new buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.add-to-cart').dataset.id);
            addToCart(productId);
        });
    });
    
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('.view-details').dataset.id);
            showProductDetails(productId);
        });
    });
}

// Get filtered products based on current filters
function getFilteredProducts() {
    let filtered = [...products];
    
    // Filter by category
    if (currentFilter !== 'all') {
        filtered = filtered.filter(product => product.category === currentFilter);
    }
    
    // Filter by gender
    if (currentGenderFilter !== 'all') {
        filtered = filtered.filter(product => product.gender === currentGenderFilter);
    }
    
    // Filter by color
    if (currentColorFilter !== 'all') {
        filtered = filtered.filter(product => product.color === currentColorFilter);
    }
    
    // Filter by price
    filtered = filtered.filter(product => product.price <= maxPrice);
    
    // Sort products
    const sortValue = sortSelect.value;
    switch(sortValue) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
        default: // featured
            filtered.sort((a, b) => (b.featured === a.featured) ? 0 : b.featured ? -1 : 1);
    }
    
    return filtered;
}

// Show product details in modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const colorName = product.color.charAt(0).toUpperCase() + product.color.slice(1);
    const colorHex = colorMap[product.color] || '#1e3a8a';
    
    modalBody.innerHTML = `
        <div class="modal-product-details">
            <div class="modal-product-images">
                <div class="main-image">
                    <img src="${fallbackImages[product.id]}" alt="${product.title}" id="mainModalImage" data-src="${product.images[0]}" data-id="${product.id}">
                </div>
                <div class="thumbnail-images">
                    ${product.images.map((img, index) => `
                        <div class="thumbnail ${index === 0 ? 'active' : ''}" data-image="${img}" data-id="${product.id}">
                            <img src="${fallbackImages[product.id]}" alt="${product.title} view ${index + 1}" data-src="${img}">
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="modal-product-info">
                <h2>${product.title}</h2>
                <div class="modal-price">
                    <span class="current-price">PKR ${product.price.toLocaleString()}</span>
                    ${product.originalPrice ? `<span class="original-price">PKR ${product.originalPrice.toLocaleString()}</span>` : ''}
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    ${product.gender === 'male' ? `<span class="gender-tag male-tag"><i class="fas fa-male"></i> Men</span>` : ''}
                    ${product.gender === 'female' ? `<span class="gender-tag female-tag"><i class="fas fa-female"></i> Women</span>` : ''}
                </div>
                <div class="modal-color">
                    <strong>Color:</strong>
                    <span class="color-chip" style="background-color: ${colorHex};"></span>
                    <span>${colorName}</span>
                </div>
                <div class="modal-sizes">
                    <strong>Available Sizes:</strong>
                    <div class="size-options">
                        ${product.sizes.map(size => `<button class="size-option" data-size="${size}">${size}</button>`).join('')}
                    </div>
                </div>
                <div class="modal-description">
                    <h3>Description</h3>
                    <p>${product.description}</p>
                </div>
                <div class="modal-actions">
                    <button class="btn-primary add-to-cart-modal" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-outline view-cart-btn">
                        <i class="fas fa-shopping-bag"></i> View Cart
                    </button>
                </div>
            </div>
        </div>
    `;
    
    productModal.classList.add('active');
    
    // Load images with fallback
    setTimeout(() => {
        // Load main image
        const mainImg = document.getElementById('mainModalImage');
        const mainImageUrl = mainImg.getAttribute('data-src');
        loadImageWithFallback(mainImageUrl, product.id, mainImg);
        
        // Load thumbnail images
        document.querySelectorAll('.thumbnail img[data-src]').forEach(img => {
            const imageUrl = img.getAttribute('data-src');
            const productId = img.parentElement.getAttribute('data-id');
            loadImageWithFallback(imageUrl, productId, img);
        });
    }, 100);
    
    // Add event listener to modal add to cart button
    document.querySelector('.add-to-cart-modal').addEventListener('click', () => {
        addToCart(productId);
        productModal.classList.remove('active');
    });
    
    // Add event listener to view cart button
    document.querySelector('.view-cart-btn').addEventListener('click', () => {
        productModal.classList.remove('active');
        showCartPage();
    });
    
    // Add event listeners to thumbnail images
    document.querySelectorAll('.thumbnail').forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            const imageUrl = this.getAttribute('data-image');
            const productId = this.getAttribute('data-id');
            const mainImg = document.getElementById('mainModalImage');
            
            loadImageWithFallback(imageUrl, productId, mainImg);
            
            // Update active thumbnail
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Add event listeners to size options
    document.querySelectorAll('.size-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            color: product.color,
            quantity: 1,
            image: product.images[0]
        });
    }
    
    updateCartCount();
    saveCartToStorage();
    showNotification(`${product.title} added to cart!`);
}

// Filter by gender
function filterByGender(gender) {
    currentGenderFilter = gender;
    currentFilter = 'all'; // Reset category filter
    
    // Update filter tabs
    filterTabs.forEach(tab => {
        tab.classList.remove('active');
        if (gender === 'male' && tab.dataset.filter === 'men') {
            tab.classList.add('active');
            currentFilter = 'men';
        } else if (gender === 'female' && tab.dataset.filter === '