// Firebase Configuration (Compat Mode for Vanilla JS)
const firebaseConfig = {
  apiKey: "AIzaSyBsRTyL6JRM0IRaEH4f2Gi2101LBmuqy7M",
  authDomain: "fashion-ecommerce-cb902.firebaseapp.com",
  projectId: "fashion-ecommerce-cb902",
  storageBucket: "fashion-ecommerce-cb902.firebasestorage.app",
  messagingSenderId: "73401207588",
  appId: "1:73401207588:web:f26a6f3cb5088700c581b1",
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

// Initialize Lucide Icons
lucide.createIcons();

// --- Navbar Scroll Effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Intersection Observer for Animations ---
const observeElements = document.querySelectorAll('.fade-up, .fade-in');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); 
        }
    });
}, { threshold: 0.1 });

setTimeout(() => {
    observeElements.forEach(el => observer.observe(el));
}, 100);

// --- Product Data ---
const products = [
    { id: 1, title: 'Cashmere Wool Coat', price: 299, originalPrice: 350, description: 'Wrap yourself in unparalleled warmth. This premium cashmere blend coat offers timeless elegance and an exceptionally soft hand-feel, perfect for elevating any winter ensemble.', category: 'women', brand: 'AURA', image1: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1974&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=1974&auto=format&fit=crop', sizes: ['XS', 'S', 'M', 'L'] },
    { id: 2, title: 'Classic Tailored Blazer', price: 189, originalPrice: 220, description: 'A structured, perfectly tailored blazer built for powerful modern professionals. Crafted from high twist yarn for wrinkle resistance.', category: 'men', brand: 'AURA', image1: 'https://images.unsplash.com/photo-1594938298596-36f594fcabce?q=80&w=1964&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop', sizes: ['S', 'M', 'L', 'XL'] },
    { id: 3, title: 'Linen Wide-Leg Trousers', price: 89, originalPrice: 110, description: 'Breezy and sophisticated wide-leg trousers crafted from 100% organic linen. Effortlessly transition from warm beach days to relaxed evening dinners.', category: 'women', brand: 'ESSENTIALS', image1: 'https://images.unsplash.com/photo-1604136172605-645391a32b2a?q=80&w=1974&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2080&auto=format&fit=crop', sizes: ['XS', 'S', 'M', 'L'] },
    { id: 4, title: 'Organic Cotton Tee', price: 35, originalPrice: 45, description: 'The ultimate everyday basic. Crafted from heavyweight organic cotton, built to retain its shape and supreme comfort wash after wash.', category: 'men', brand: 'BASICS', image1: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1974&auto=format&fit=crop', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
    { id: 5, title: 'Pleated Mini Skirt', price: 65, originalPrice: 80, description: 'A chic and structured pleated mini skirt featuring a concealed side zipper and built-in liner for all-day comfort and mobility.', category: 'women', brand: 'AURA', image1: 'https://images.unsplash.com/photo-1582142306909-195724d33ffc?q=80&w=2070&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1551048732-f38b2dd28c11?q=80&w=2075&auto=format&fit=crop', sizes: ['XS', 'S', 'M'] },
    { id: 6, title: 'Kids Denim Jacket', price: 45, originalPrice: 60, description: 'A rugged yet soft denim jacket perfectly scaled down for the little ones. Features durable stitching and easy-snap buttons.', category: 'kids', brand: 'AURA KIDS', image1: 'https://images.unsplash.com/photo-1604467794349-0b74285de7e7?q=80&w=2070&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=2074&auto=format&fit=crop', sizes: ['4Y', '6Y', '8Y', '10Y'] },
    { id: 7, title: 'Silk Slip Dress', price: 145, originalPrice: 195, description: 'Minimalist luxury embodied. This 100% pure silk slip dress drapes gracefully along the silhouette, exuding understated evening glamour.', category: 'women', brand: 'AURA LUXE', image1: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=2083&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1485230895905-ef6447e0ba0c?q=80&w=2070&auto=format&fit=crop', sizes: ['S', 'M', 'L'] },
    { id: 8, title: 'Chunky Knit Sweater', price: 110, originalPrice: 140, description: 'Stay warm out there. A highly textured, chunky cable knit sweater woven with thick yarn to ensure incredible insulation and rustic style.', category: 'men', brand: 'ESSENTIALS', image1: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?q=80&w=1972&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1965&auto=format&fit=crop', sizes: ['M', 'L', 'XL'] },
    { id: 9, title: 'Toddler Puffer Vest', price: 55, originalPrice: 70, description: 'Keep the core warm without restricting play. A lightweight, water-resistant puffer vest packed with premium alternative down.', category: 'kids', brand: 'AURA KIDS', image1: 'https://images.unsplash.com/photo-1621458641151-54b9f0ed2708?q=80&w=1974&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=2074&auto=format&fit=crop', sizes: ['2T', '3T', '4T', '5T'] },
    { id: 10, title: 'Leather Crossbody Bag', price: 120, originalPrice: 160, description: 'Genuine pebble leather crossbody bag featuring a minimalist strap, brass hardware, and enough space for your absolute daily essentials.', category: 'women', brand: 'AURA', image1: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=2015&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=1974&auto=format&fit=crop', sizes: ['OS'] },
    { id: 11, title: 'Men\'s Overcoat', price: 210, originalPrice: 280, description: 'Command attention. A heavy wool-blend overcoat with an extended length, perfect for layering over blazers and thick sweaters.', category: 'men', brand: 'AURA LUXE', image1: 'https://images.unsplash.com/photo-1520975867597-0af37a22e31e?q=80&w=1974&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1512207843876-0568d4078dbb?q=80&w=2084&auto=format&fit=crop', sizes: ['M', 'L', 'XL', 'XXL'] },
    { id: 12, title: 'Kids Waterproof Boots', price: 60, originalPrice: 85, description: 'Let them splash. Fully sealed waterproof boots designed to keep little feet incredibly dry while providing thick tread for stability.', category: 'kids', brand: 'AURA KIDS', image1: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=2070&auto=format&fit=crop', image2: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop', sizes: ['10', '11C', '12C', '13C', '1Y'] }
];

let wishlist = [];

// --- Rendering Products ---
const productGrid = document.getElementById('productGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const loadMoreBtn = document.getElementById('loadMoreBtn');
let displayLimit = 8;
let currentFilter = 'all';

function renderProducts() {
    productGrid.innerHTML = '';
    
    let filtered = currentFilter === 'all' ? products : products.filter(p => p.category === currentFilter);
    let itemsToDisplay = filtered.slice(0, displayLimit);
    
    if (itemsToDisplay.length >= filtered.length) {
        if(loadMoreBtn) loadMoreBtn.style.display = 'none';
    } else {
        if(loadMoreBtn) loadMoreBtn.style.display = 'inline-block';
    }

    itemsToDisplay.forEach((product, index) => {
        const delay = (index % 4) * 0.1; 
        const el = document.createElement('a');
        el.className = 'product-card fade-up visible'; 
        el.href = 'javascript:void(0)';
        el.style.animationDelay = `${delay}s`;
        
        // Open modal when card is clicked
        el.onclick = () => openProductModal(product.id);
        
        el.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image1}" alt="${product.title}" class="product-img-main" loading="lazy">
                <img src="${product.image2}" alt="${product.title}" class="product-img-hover" loading="lazy">
                <div class="product-actions">
                    <button class="action-btn" aria-label="Add to cart" onclick="event.stopPropagation(); addToCart(${product.id})" title="Add to Cart"><i data-lucide="shopping-bag"></i></button>
                    <button class="action-btn" aria-label="Quick View" title="Quick View" onclick="event.stopPropagation(); openProductModal(${product.id})"><i data-lucide="eye"></i></button>
                    <button class="action-btn" aria-label="Add to wishlist" title="Wishlist" onclick="event.stopPropagation(); toggleWishlistItem(${product.id}, this)"><i data-lucide="heart" style="${wishlist.some(w => w.id === product.id) ? 'fill: #ff4d4d; color: #ff4d4d;' : ''}"></i></button>
                    <button class="action-btn" aria-label="Share" title="Share" onclick="event.stopPropagation(); shareProduct(${product.id})"><i data-lucide="share-2"></i></button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-brand">${product.brand}</p>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
            </div>
        `;
        productGrid.appendChild(el);
    });
    
    lucide.createIcons();
}

// Initial render
renderProducts();

// Filter tabs functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        displayLimit = 8; 
        renderProducts();
    });
});

if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        displayLimit += 4;
        renderProducts();
    });
}

// --- Product Detail Modal Functionality ---
const productModalOverlay = document.getElementById('productModalOverlay');
const closeProductModalBtn = document.getElementById('closeProductModal');

let currentActiveProduct = null;
let currentSelectedSize = null;

window.openProductModal = function(productId) {
    const product = products.find(p => p.id === productId);
    if(!product) return;
    
    currentActiveProduct = product;
    currentSelectedSize = product.sizes[0]; // Default size
    
    // Images
    const mainImage = document.getElementById('modalMainImage');
    mainImage.src = product.image1;
    
    const thumbnailsContainer = document.getElementById('modalThumbnails');
    thumbnailsContainer.innerHTML = `
        <img src="${product.image1}" class="modal-thumb active" onclick="document.getElementById('modalMainImage').src=this.src; document.querySelectorAll('.modal-thumb').forEach(t=>t.classList.remove('active')); this.classList.add('active')">
        <img src="${product.image2}" class="modal-thumb" onclick="document.getElementById('modalMainImage').src=this.src; document.querySelectorAll('.modal-thumb').forEach(t=>t.classList.remove('active')); this.classList.add('active')">
    `;
    
    // Info
    document.getElementById('modalBrand').textContent = product.brand;
    document.getElementById('modalTitle').textContent = product.title;
    document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modalOriginalPrice').textContent = `$${product.originalPrice.toFixed(2)}`;
    
    const discountPercent = Math.round((1 - (product.price / product.originalPrice)) * 100);
    document.getElementById('modalDiscount').textContent = `Save ${discountPercent}%`;
    
    document.getElementById('modalDescription').textContent = product.description;
    
    // Sizes
    const sizesContainer = document.getElementById('modalSizes');
    sizesContainer.innerHTML = '';
    
    product.sizes.forEach(size => {
        const btn = document.createElement('button');
        btn.className = `size-btn ${size === currentSelectedSize ? 'active' : ''}`;
        btn.textContent = size;
        btn.onclick = () => {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSelectedSize = size;
        };
        sizesContainer.appendChild(btn);
    });
    
    // Reset Add To Cart Event Listener by replacing and cloning node
    const oldBtn = document.getElementById('modalAddToCartBtn');
    const newBtn = oldBtn.cloneNode(true);
    oldBtn.parentNode.replaceChild(newBtn, oldBtn);
    
    newBtn.addEventListener('click', () => {
        addToCart(product.id, currentSelectedSize);
        closeProductModal();
    });
    
    // Share button
    const shareBtn = document.getElementById('modalShareBtn');
    const newShareBtn = shareBtn.cloneNode(true);
    shareBtn.parentNode.replaceChild(newShareBtn, shareBtn);
    
    newShareBtn.addEventListener('click', () => {
        shareProduct(product.id);
    });
    
    // Re-init lucide icons incase clone broke it
    lucide.createIcons();
    
    productModalOverlay.classList.add('active');
}

window.shareProduct = async function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const shareUrl = `${window.location.origin}${window.location.pathname}?product=${product.id}`;
    
    // Sync to Firebase if logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if(currentUser) {
        try {
            await db.collection('shared').add({
                userEmail: currentUser.email,
                productId: product.id,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            });
        } catch (e) { console.error("Firebase sync error", e); }
    }
    
    // Use Native OS App Sharing if supported (Mobile phones, modern OS)
    if (navigator.share) {
        try {
            await navigator.share({
                title: `AURA - ${product.title}`,
                text: `Check out this amazing ${product.title} on AURA fashion!`,
                url: shareUrl,
            });
            showToast("Thanks for sharing!");
        } catch (err) {
            console.log('User cancelled share or error:', err);
        }
    } else {
        // Fallback to copying link
        try {
            await navigator.clipboard.writeText(shareUrl);
            showToast("Product Link Copied to Clipboard!");
        } catch (e) {
            console.error(e);
            showToast("Failed to copy link.");
        }
    }
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if(!toast) return;
    toast.textContent = message;
    toast.style.bottom = '20px';
    setTimeout(() => {
        toast.style.bottom = '-100px';
    }, 3000);
}

// Check URL parameters for direct product routing on load
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productIdParam = urlParams.get('product');
    if(productIdParam) {
        const pId = parseInt(productIdParam, 10);
        if(!isNaN(pId)) {
            // Slight delay to ensure DOM is ready
            setTimeout(() => openProductModal(pId), 500);
        }
    }
});

function closeProductModal() {
    productModalOverlay.classList.remove('active');
}

closeProductModalBtn.addEventListener('click', closeProductModal);
productModalOverlay.addEventListener('click', (e) => {
    if (e.target === productModalOverlay) closeProductModal();
});


// --- Cart Functionality ---
let cart = [];

const cartOverlay = document.getElementById('cartOverlay');
const openCartBtn = document.getElementById('openCart');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartTotalAmount = document.getElementById('cartTotalAmount');
const checkoutBtn = document.getElementById('checkoutBtn');

function toggleCart() {
    cartOverlay.classList.toggle('active');
}

openCartBtn.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) toggleCart();
});

// Added 'size' parameter defaulting to arbitrary size if called from main quick add
window.addToCart = function(productId, size = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const finalSize = size || product.sizes[0];
    
    // Check if we have that specific product AND size
    const existing = cart.find(item => item.product.id === productId && item.size === finalSize);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ product, quantity: 1, size: finalSize });
    }
    
    updateCartUI();
    cartOverlay.classList.add('active'); 
}

// Generate unique ID based on product and size to remove properly
window.removeFromCart = function(productId, size) {
    cart = cart.filter(item => !(item.product.id === productId && item.size === size));
    updateCartUI();
}

function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is currently empty.</p>';
    } else {
        cart.forEach(item => {
            total += item.product.price * item.quantity;
            count += item.quantity;
            
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.product.image1}" alt="${item.product.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.product.title}</h4>
                    <span style="font-size: 0.8rem; background: var(--border); padding: 2px 5px; border-radius: 3px;">Size: ${item.size}</span>
                    <p class="cart-item-price">$${item.product.price.toFixed(2)} x ${item.quantity}</p>
                    <button class="remove-item" onclick="removeFromCart(${item.product.id}, '${item.size}')">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(el);
        });
    }
    
    cartBadge.textContent = count;
    cartTotalAmount.textContent = `$${total.toFixed(2)}`;
}

// --- Wishlist Functionality ---
const wishlistOverlay = document.getElementById('wishlistOverlay');
const openWishlistBtn = document.getElementById('openWishlist');
const closeWishlistBtn = document.getElementById('closeWishlist');
const wishlistItemsContainer = document.getElementById('wishlistItems');
const wishlistBadge = document.getElementById('wishlistBadge');

window.toggleWishlist = function() {
    if(wishlistOverlay) wishlistOverlay.classList.toggle('active');
}

if(openWishlistBtn) openWishlistBtn.addEventListener('click', toggleWishlist);
if(closeWishlistBtn) closeWishlistBtn.addEventListener('click', toggleWishlist);
if(wishlistOverlay) {
    wishlistOverlay.addEventListener('click', (e) => {
        if (e.target === wishlistOverlay) toggleWishlist();
    });
}

window.toggleWishlistItem = async function(productId, btnElement) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        if(btnElement) {
            btnElement.querySelector('i').style.color = '';
            btnElement.querySelector('i').style.fill = 'none';
        }
        
        if (currentUser) {
            try {
                const docId = `${currentUser.email}_${productId}`;
                await db.collection('wishlist').doc(docId).delete();
            } catch(e) { console.error("Error removing from FB wishlist", e); }
        }
    } else {
        wishlist.push(product);
        if(btnElement) {
            btnElement.querySelector('i').style.color = '#ff4d4d';
            btnElement.querySelector('i').style.fill = '#ff4d4d';
        }
        
        if (currentUser) {
            try {
                const docId = `${currentUser.email}_${productId}`;
                await db.collection('wishlist').doc(docId).set({
                    userEmail: currentUser.email,
                    productId: product.id,
                    productName: product.title,
                    price: product.price,
                    image: product.image1,
                    timestamp: firebase.firestore.FieldValue.serverTimestamp()
                });
            } catch(e) { 
                console.error("Error saving to FB wishlist", e); 
                if(e.code === 'permission-denied') alert('Firebase Database Error! You forgot to set Firestore Rules to "allow read, write: if true;"');
            }
        } else {
            alert("Login required to permanently save wishlist!");
        }
    }
    
    updateWishlistUI();
}

window.removeFromWishlist = async function(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        try {
            const docId = `${currentUser.email}_${productId}`;
            await db.collection('wishlist').doc(docId).delete();
        } catch(e) { console.error("Error removing from FB wishlist", e); }
    }
    
    updateWishlistUI();
    renderProducts(); 
}

function updateWishlistUI() {
    if(!wishlistItemsContainer) return;
    wishlistItemsContainer.innerHTML = '';
    
    if (wishlist.length === 0) {
        wishlistItemsContainer.innerHTML = '<p class="empty-cart">Your wishlist is currently empty.</p>';
    } else {
        wishlist.forEach(product => {
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${product.image1}" alt="${product.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${product.title}</h4>
                    <p class="cart-item-price">$${product.price.toFixed(2)}</p>
                    <div style="display: flex; gap: 10px; margin-top: 5px;">
                        <button class="remove-item" onclick="removeFromWishlist(${product.id})">Remove</button>
                        <button class="remove-item" style="color: var(--primary);" onclick="addToCart(${product.id}); removeFromWishlist(${product.id}); toggleWishlist();">Move to Cart</button>
                    </div>
                </div>
            `;
            wishlistItemsContainer.appendChild(el);
        });
    }
    
    if(wishlistBadge) wishlistBadge.textContent = wishlist.length;
}

// WhatsApp Checkout
checkoutBtn.addEventListener('click', async () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    let message = "welcome to EKART\n\n*I would like to place an order:*\n\n";
    let total = 0;
    
    // Build cart items array for Database
    const dbItems = [];
    
    cart.forEach(item => {
        message += `- ${item.quantity}x ${item.product.title} [Size: ${item.size}] @ $${item.product.price.toFixed(2)}\n`;
        total += item.product.price * item.quantity;
        dbItems.push({
            id: item.product.id,
            title: item.product.title,
            size: item.size,
            price: item.product.price,
            quantity: item.quantity,
            image: item.product.image1
        });
    });
    
    message += `\n*Total Amount: $${total.toFixed(2)}*\n\nPlease let me know the payment details.`;
    
    // Save order to Firebase if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        try {
            await db.collection('orders').add({
                userEmail: currentUser.email,
                items: dbItems,
                totalAmount: total,
                status: 'Processing',
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            console.log("Order saved to Firebase Firestore!");
            cart = [];
            updateCartUI();
        } catch (e) {
            console.error("Error saving order: ", e);
            alert("Database write error. Check console.");
        }
    }
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919626124521?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
});

// --- Search Functionality ---
const searchOverlay = document.getElementById('searchOverlay');
const openSearchBtn = document.getElementById('openSearch');
const closeSearchBtn = document.getElementById('closeSearch');

function toggleSearch() {
    searchOverlay.classList.toggle('active');
    if (searchOverlay.classList.contains('active')) {
        setTimeout(() => document.getElementById('searchInput').focus(), 100);
    }
}

openSearchBtn.addEventListener('click', toggleSearch);
closeSearchBtn.addEventListener('click', toggleSearch);
searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) toggleSearch();
});

// --- Mobile Navigation Menu ---
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const closeMobileMenu = document.getElementById('closeMobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if(mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
    });

    closeMobileMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            mobileMenu.classList.remove('active');
            const targetCat = link.getAttribute('data-target');
            if(targetCat) {
                // Trigger the filter button selection
                const filterBtn = document.querySelector(`[data-filter="${targetCat}"]`);
                if(filterBtn) {
                    filterBtn.click();
                    document.getElementById('trending').scrollIntoView();
                }
            } else {
                // Standard anchor linkage
                const href = link.getAttribute('href').replace('#', '');
                const targetElem = document.getElementById(href);
                if(targetElem) {
                    targetElem.scrollIntoView();
                }
            }
        });
    });
}

// --- Contact Us Scrolling ---
const contactLink = document.getElementById('contactLink');
if(contactLink) {
    contactLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    });
}

// --- Auth Functionality ---
const openAuthBtn = document.getElementById('openAuth');
const authOverlay = document.getElementById('authOverlay');
const closeAuthBtn = document.getElementById('closeAuth');

const authTabs = document.querySelectorAll('.auth-tab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

const authContentLoggedOut = document.getElementById('authContentLoggedOut');
const authContentLoggedIn = document.getElementById('authContentLoggedIn');
const authDisplayName = document.getElementById('authDisplayName');
const logoutBtn = document.getElementById('logoutBtn');

function toggleAuth() {
    authOverlay.classList.toggle('active');
}

openAuthBtn.addEventListener('click', toggleAuth);
closeAuthBtn.addEventListener('click', toggleAuth);
authOverlay.addEventListener('click', (e) => {
    if (e.target === authOverlay) toggleAuth();
});

authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        authTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.tab;
        
        if (target === 'login') {
            document.getElementById('loginForm').classList.add('active');
            document.getElementById('signupForm').classList.remove('active');
        } else {
            document.getElementById('signupForm').classList.add('active');
            document.getElementById('loginForm').classList.remove('active');
        }
    });
});

async function syncWishlistFromFirebase() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    try {
        const snapshot = await db.collection('wishlist')
            .where('userEmail', '==', currentUser.email)
            .get();
            
        wishlist = [];
        snapshot.forEach(doc => {
            const data = doc.data();
            const product = products.find(p => p.id === data.productId);
            if(product) wishlist.push(product);
        });
        
        updateWishlistUI();
        renderProducts(); 
    } catch(e) {
        console.error("Error fetching wishlist", e);
    }
}

function updateAuthState() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        authContentLoggedOut.style.display = 'none';
        authContentLoggedIn.style.display = 'block';
        authDisplayName.textContent = currentUser.name;
        openAuthBtn.style.color = 'var(--accent)'; 
        
        // Update Sidebar Profile
        if (document.getElementById('dbProfileName')) {
            document.getElementById('dbProfileName').textContent = currentUser.name;
            document.getElementById('dbProfileEmail').textContent = currentUser.email;
            document.getElementById('profileAvatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=random&color=fff`;
            
            // Generate pseudo-completion %
            let completion = 50; 
            if(localStorage.getItem('langPref')) completion += 25;
            if(wishlist.length > 0) completion += 25;
            
            document.getElementById('profileCompletionText').textContent = completion + '%';
            document.getElementById('profileCompletionBar').style.width = completion + '%';
        }
        
        syncWishlistFromFirebase();
    } else {
        authContentLoggedOut.style.display = 'block';
        authContentLoggedIn.style.display = 'none';
        openAuthBtn.style.color = '';
        wishlist = [];
        updateWishlistUI();
        renderProducts();
    }
}

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    
    const btn = document.getElementById('signupSubmitBtn');
    const spinner = btn.querySelector('.spinner');
    const btnText = btn.querySelector('.btn-text');
    const authContainer = document.querySelector('.auth-container');
    
    spinner.style.display = 'block';
    btnText.textContent = 'Processing...';
    authContainer.classList.remove('error-shake');
    
    try {
        const userRef = db.collection('users').doc(email);
        const doc = await userRef.get();
        if (doc.exists) {
            authContainer.classList.add('error-shake');
            alert('An account with this email already exists in the Database!');
            spinner.style.display = 'none';
            btnText.textContent = 'Create Account';
            return;
        }
        
        const newUser = { name, email, password, createdAt: firebase.firestore.FieldValue.serverTimestamp() };
        await userRef.set(newUser);
        
        // Auto login session
        localStorage.setItem('currentUser', JSON.stringify({ name, email }));
        showToast('Account created securely!');
        updateAuthState();
        signupForm.reset();
        document.getElementById('closeAuth').click();
    } catch(err) {
        console.error(err);
        authContainer.classList.add('error-shake');
        if(err.code === 'permission-denied') {
            alert('Signup Failed: permission-denied! You MUST go to your Firebase Console -> Firestore Database -> Rules, and change it to "allow read, write: if true;"');
        } else {
            alert('Database connection failed. Please check your console.');
        }
    } finally {
        spinner.style.display = 'none';
        btnText.textContent = 'Create Account';
    }
});

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const btn = document.getElementById('loginSubmitBtn');
    const spinner = btn.querySelector('.spinner');
    const btnText = btn.querySelector('.btn-text');
    const authContainer = document.querySelector('.auth-container');
    
    spinner.style.display = 'block';
    btnText.textContent = 'Verifying...';
    authContainer.classList.remove('error-shake');
    
    try {
        const userRef = db.collection('users').doc(email);
        const doc = await userRef.get();
        
        if (doc.exists && doc.data().password === password) {
            const user = doc.data();
            localStorage.setItem('currentUser', JSON.stringify({ name: user.name, email: user.email }));
            showToast(`Welcome back, ${user.name}!`);
            updateAuthState();
            loginForm.reset();
            document.getElementById('closeAuth').click();
        } else {
            authContainer.classList.add('error-shake');
            showToast('Invalid email or password.');
            // small delay to reshow text
        }
    } catch(err) {
        console.error(err);
        authContainer.classList.add('error-shake');
        if(err.code === 'permission-denied') {
            alert('Login Failed: permission-denied! You MUST update your Firestore Rules to allow read/write.');
        } else {
            alert('Database connection failed.');
        }
    } finally {
        spinner.style.display = 'none';
        btnText.textContent = 'Log In';
    }
});

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    alert('Logged out successfully.');
    updateAuthState();
});

// Run on initial load
updateAuthState();

// --- Account Dashboard & Firebase Logic ---
const dashboardOverlay = document.getElementById('dashboardOverlay');
const closeDashboardBtn = document.getElementById('closeDashboard');
const dashboardTabs = document.querySelectorAll('.dashboard-tab');
const dashboardViews = document.querySelectorAll('.dashboard-view');

window.openDashboard = function(tabName) {
    if(document.getElementById('closeAuth')) {
        document.getElementById('closeAuth').click();
    }
    
    dashboardOverlay.classList.add('active');
    
    const tabBtn = document.querySelector(`[data-db-tab="${tabName}"]`);
    if(tabBtn) tabBtn.click();
    
    loadDashboardData(tabName);
}

closeDashboardBtn.addEventListener('click', () => {
    dashboardOverlay.classList.remove('active');
});

dashboardTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        dashboardTabs.forEach(t => t.classList.remove('active'));
        dashboardViews.forEach(v => v.classList.remove('active'));
        
        tab.classList.add('active');
        const viewId = 'view-' + tab.dataset.dbTab;
        document.getElementById(viewId).classList.add('active');
        
        loadDashboardData(tab.dataset.dbTab);
    });
});

async function loadDashboardData(tabName) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if(!currentUser) return;
    
    if (tabName === 'orders') {
        const ordersList = document.getElementById('ordersList');
        ordersList.innerHTML = '<p>Loading your secure orders...</p>';
        try {
            const snapshot = await db.collection('orders')
                .where('userEmail', '==', currentUser.email)
                .get();
                
            if (snapshot.empty) {
                ordersList.innerHTML = '<p>No past orders found.</p>';
                return;
            }
            
            // Native JS Sort to avoid Firebase Compound Index Errors
            const orderDocs = [];
            snapshot.forEach(doc => orderDocs.push({ id: doc.id, ...doc.data() }));
            
            orderDocs.sort((a, b) => {
                const timeA = a.createdAt ? a.createdAt.toMillis() : 0;
                const timeB = b.createdAt ? b.createdAt.toMillis() : 0;
                return timeB - timeA;
            });
            
            let html = '';
            orderDocs.forEach(order => {
                const dateHtml = order.createdAt ? new Date(order.createdAt.toDate()).toLocaleDateString() : 'Just now';
                
                let itemsHtml = order.items.map(item => `
                    <div style="display: flex; gap: 10px; margin-top: 10px; align-items: center;">
                        <img src="${item.image}" style="width: 40px; height: 50px; object-fit: cover; border-radius: 4px;">
                        <div>
                            <p style="font-size: 0.9rem; margin: 0;">${item.quantity}x ${item.title} (Size: ${item.size})</p>
                            <p style="font-size: 0.8rem; color: var(--text-muted); margin: 0;">$${item.price.toFixed(2)} each</p>
                        </div>
                    </div>
                `).join('');
                
                html += `
                    <div style="border: 1px solid var(--border); padding: 1.5rem; border-radius: 6px; margin-bottom: 1rem;">
                        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border); padding-bottom: 10px; margin-bottom: 15px;">
                            <span style="font-weight: 500;">Order ID: ${order.id.slice(-6).toUpperCase()}</span>
                            <span style="color: var(--primary); font-weight: 500;">${order.status}</span>
                        </div>
                        <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 5px;">Placed on: ${dateHtml}</p>
                        <p style="color: var(--text-muted); font-size: 0.85rem;">Total Amount: <strong style="color: var(--text-main);">$${order.totalAmount.toFixed(2)}</strong></p>
                        ${itemsHtml}
                    </div>
                `;
            });
            ordersList.innerHTML = html;
        } catch(e) {
            console.error(e);
            ordersList.innerHTML = '<p style="color: red;">Failed to load data. Ensure your Firestore permissions are set to "allow read, write: if true;"</p>';
        }
    }
    
    if (tabName === 'issues') {
        loadPastIssues(currentUser.email);
    }
    
    if (tabName === 'shared') {
        const grid = document.getElementById('sharedProductsGrid');
        grid.innerHTML = '<p style="grid-column: 1/-1;">Loading your shared products...</p>';
        
        try {
            const snapshot = await db.collection('shared')
                .where('userEmail', '==', currentUser.email)
                .get();
                
            grid.innerHTML = '';
            
            if(snapshot.empty) {
                grid.innerHTML = '<p style="grid-column: 1/-1; color: var(--text-muted);">You haven\'t shared any products yet. Open a product and click the share icon!</p>';
                return;
            }
            
            // Native JS Sort to prevent index errors
            const sharedDocs = [];
            snapshot.forEach(doc => sharedDocs.push(doc.data()));
            sharedDocs.sort((a, b) => {
                const timeA = a.timestamp ? a.timestamp.toMillis() : 0;
                const timeB = b.timestamp ? b.timestamp.toMillis() : 0;
                return timeB - timeA;
            });
            
            // Limit to top 20 and deduplicate
            const displayedIds = new Set();
            let count = 0;
            
            sharedDocs.forEach((data) => {
                if(count >= 20 || displayedIds.has(data.productId)) return;
                displayedIds.add(data.productId);
                count++;
                
                const product = products.find(p => p.id === data.productId);
                if(!product) return;
                
                const el = document.createElement('a');
                el.className = 'product-card visible'; 
                el.href = 'javascript:void(0)';
                el.onclick = () => openProductModal(product.id);
                el.innerHTML = `
                    <div class="product-image-container">
                        <img src="${product.image1}" alt="${product.title}" class="product-img-main">
                    </div>
                    <div class="product-info">
                        <h3 class="product-title" style="font-size: 1rem;">${product.title}</h3>
                        <p class="product-price" style="font-size: 0.9rem;">$${product.price.toFixed(2)}</p>
                    </div>
                `;
                grid.appendChild(el);
            });
        } catch(e) {
            console.error("Error fetching shared items", e);
            grid.innerHTML = '<p style="grid-column: 1/-1; color: red;">Failed to load shared history.</p>';
        }
    }

    if (tabName === 'rating') {
        const ratingList = document.getElementById('ratingItemsList');
        ratingList.innerHTML = '<p style="grid-column: 1/-1;">Loading your purchased items...</p>';
        
        try {
            // Fetch past orders to find what user can rate
            const ordersSnap = await db.collection('orders').where('userEmail', '==', currentUser.email).get();
            const purchasedItems = new Map(); 
            
            ordersSnap.forEach(doc => {
                const orderData = doc.data();
                if(orderData.items) {
                    orderData.items.forEach(item => {
                        purchasedItems.set(item.id, item);
                    });
                }
            });
            
            if(purchasedItems.size === 0) {
                ratingList.innerHTML = '<p style="color: var(--text-muted);">You need to purchase items first before reviewing them!</p>';
                return;
            }
            
            // Fetch existing ratings
            const ratingsSnap = await db.collection('ratings').where('userEmail', '==', currentUser.email).get();
            const ratedItemsMap = new Map();
            ratingsSnap.forEach(doc => {
                 const rd = doc.data();
                 ratedItemsMap.set(rd.productId, rd.rating);
            });
            
            let html = '';
            
            purchasedItems.forEach((item, pId) => {
                const existingRating = ratedItemsMap.get(pId) || 0;
                const isRated = existingRating > 0;
                
                let starsHtml = '';
                for(let i=1; i<=5; i++) {
                     const color = i <= existingRating ? '#ffca28' : '#ccc';
                     const cursor = isRated ? 'default' : 'pointer';
                     const clickAction = isRated ? '' : `onclick="selectStar(${pId}, ${i})"`;
                     starsHtml += `<span style="font-size: 1.8rem; color: ${color}; cursor: ${cursor};" ${clickAction}>★</span>`;
                }
                
                const btnHtml = isRated 
                    ? `<button class="btn btn-outline" style="margin-left: 15px; padding: 5px 15px;" disabled>Rated</button>`
                    : `<button class="btn btn-outline" style="margin-left: 15px; padding: 5px 15px;" onclick="const r = document.getElementById('stars_${pId}').getAttribute('data-current-rating'); if(!r || r==0) { alert('Please select a star rating first!'); } else { submitRating(${pId}, parseInt(r), this); }">Submit</button>`;

                html += `
                    <div style="border: 1px solid var(--border); padding: 1.5rem; border-radius: 6px; display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem;">
                        <img src="${item.image}" style="width: 60px; height: 80px; object-fit: cover; border-radius: 4px;">
                        <div style="flex: 1;">
                            <h4 style="margin-bottom: 0.2rem;">${item.title}</h4>
                            <p style="color: var(--text-muted); font-size: 0.85rem;">Size: ${item.size}</p>
                        </div>
                        <div style="display: flex; align-items: center;" id="stars_${pId}" data-current-rating="0">
                             ${starsHtml}
                             ${btnHtml}
                        </div>
                    </div>
                `;
            });
            
            ratingList.innerHTML = html;
            
        } catch(e) {
            console.error("Error loading ratings data: ", e);
            ratingList.innerHTML = '<p style="color: red;">Failed to load rating history.</p>';
        }
    }
}

// Global Rating Functions
window.selectStar = function(productId, value) {
    const container = document.getElementById(`stars_${productId}`);
    if(!container) return;
    const stars = container.querySelectorAll('span');
    stars.forEach((star, index) => {
        if(index < value) {
            star.style.color = '#ffca28';
        } else {
            star.style.color = '#ccc';
        }
    });
    container.setAttribute('data-current-rating', value);
}

window.submitRating = async function(productId, ratingValue, btnElement) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if(!currentUser) return;
    try {
        await db.collection('ratings').doc(`${currentUser.email}_${productId}`).set({
            userEmail: currentUser.email,
            productId: productId,
            rating: ratingValue,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });
        alert('Thank you! Rating saved securely to Firebase Database.');
        btnElement.textContent = "Rated";
        btnElement.disabled = true;
    } catch(e) {
        console.error(e);
        alert('Failed to save rating.');
    }
}

// Order Issues Form Logic
const issueForm = document.getElementById('issueForm');
if(issueForm) {
    issueForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if(!currentUser) {
            alert("Please login first to submit tickets."); return;
        }
        
        const dbOrderId = document.getElementById('issueOrderNumber').value;
        const desc = document.getElementById('issueDescription').value;
        
        try {
            await db.collection('issues').add({
                userEmail: currentUser.email,
                orderRef: dbOrderId,
                description: desc,
                status: 'Open',
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            alert('Issue submitted successfully to Firebase Support Queue!');
            issueForm.reset();
            loadPastIssues(currentUser.email);
        } catch(err) {
            console.error("Error submitting issue: ", err);
            alert("Failed to submit issue database.");
        }
    });
}

async function loadPastIssues(email) {
    const list = document.getElementById('issuesList');
    list.innerHTML = "Querying Database...";
    try {
        const snapshot = await db.collection('issues')
            .where('userEmail', '==', email)
            .get();
        if(snapshot.empty) {
            list.innerHTML = "You have not filed any issues.";
            return;
        }
        let html = '';
        snapshot.forEach(doc => {
            const data = doc.data();
            html += `
                <div style="background: var(--bg-light); padding: 1rem; border-radius: 4px; border-left: 3px solid #ff4d4d; margin-bottom: 10px;">
                    <strong style="color: var(--text-main);">Order: ${data.orderRef}</strong>
                    <span style="float: right; font-size: 0.8rem; background: #fff; padding: 2px 6px; border-radius: 20px;">Ticket: ${data.status}</span>
                    <p style="margin-top: 5px; font-size: 0.9rem;">${data.description}</p>
                </div>
            `;
        });
        list.innerHTML = html;
    } catch(e) {
        list.innerHTML = "Error loading issues collection.";
    }
}

// Language Settings Logic
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const lang = btn.dataset.lang;
        
        localStorage.setItem('langPref', lang);
        
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if(currentUser) {
            try {
                await db.collection('userPrefs').doc(currentUser.email).set({
                    language: lang
                }, { merge: true });
                showToast("Language preference synchronized to Firebase!");
                updateAuthState(); // trigger completion bar update
            } catch(error) {
                console.error(error);
            }
        }
    });
});

// --- Dark Mode Logic ---
const themeToggle = document.getElementById('themeToggle');
const isDark = localStorage.getItem('darkMode') === 'true';

if (isDark) {
    document.body.classList.add('dark-theme');
    if(themeToggle) themeToggle.checked = true;
}

if (themeToggle) {
    themeToggle.addEventListener('change', (e) => {
        if(e.target.checked) {
            document.body.classList.add('dark-theme');
            localStorage.setItem('darkMode', 'true');
            showToast("Dark Mode Enabled");
        } else {
            document.body.classList.remove('dark-theme');
            localStorage.setItem('darkMode', 'false');
            showToast("Light Mode Enabled");
        }
    });
}

// --- Contact Form Logic ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('contactSubmitBtn');
        const text = btn.querySelector('.btn-text');
        
        text.textContent = 'Sending...';
        btn.style.opacity = '0.8';
        btn.style.pointerEvents = 'none';
        
        // Simulate Network Request
        setTimeout(() => {
            btn.style.background = '#10b981'; // Success Green
            btn.style.borderColor = '#10b981';
            btn.style.color = '#fff';
            text.innerHTML = '<i data-lucide="check" style="margin-right: 8px;"></i> Message Sent!';
            lucide.createIcons();
            
            showToast("Thank you for reaching out! We'll reply soon.");
            contactForm.reset();
            
            setTimeout(() => {
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.style.color = '';
                text.textContent = 'Send Message';
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'auto';
            }, 4000);
        }, 1500);
    });
}

