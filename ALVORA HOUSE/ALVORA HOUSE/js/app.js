// ALVORA House - Main Application Controller
import { STORE_CONFIG, CATEGORIES, PRODUCTS, REVIEWS, FAQS, WILAYAS } from './data.js';
import { store } from './store.js';
import { CheckoutDrawer } from './checkout.js';

class AlvoraApp {
  constructor() {
    this.currentHeroSlide = 0;
    this.heroSlideInterval = null;
    this.quickViewProduct = null;
    this.quickViewSelectedOption = null;
    this.quickViewSelectedColor = null;
    this.quickViewQuantity = 1;
    this.checkoutDrawer = null;
  }

  init() {
    // Initialize components
    this.initNavbar();
    this.initHeroSlider();
    this.initCategoryFilters();
    this.initSearchAndSort();
    this.renderProducts();
    this.initQuickViewModal();
    this.initCartDrawer();
    this.initWishlistDrawer();
    this.initOrderSuccessModal();
    this.initReviews();
    this.initFAQ();
    this.initFloatingContact();

    // Initialize Checkout Drawer
    this.checkoutDrawer = new CheckoutDrawer();

    // Global Order Now listener (handles cards, hero slides, spotlight, and all dynamic buttons)
    document.addEventListener('click', (e) => {
      const orderBtn = e.target.closest('.btn-order-now, .hero-cta-order');
      if (orderBtn && !orderBtn.closest('#quickViewModal') && !orderBtn.closest('#checkoutDrawer')) {
        e.preventDefault();
        const prodId = orderBtn.getAttribute('data-id') || orderBtn.getAttribute('data-product-id');
        if (prodId) {
          store.prepareDirectOrder(prodId);
        }
      }
    });

    // Check URL hash on page load & hash changes
    this.handleUrlHash();
    window.addEventListener('hashchange', () => this.handleUrlHash());

    // Subscribe to store updates
    store.subscribe((event) => {
      if (event === 'filter-changed') {
        this.renderProducts();
      } else if (event === 'cart-updated') {
        this.updateNavBadges();
        this.renderCartDrawerItems();
      } else if (event === 'wishlist-updated') {
        this.updateNavBadges();
        this.renderWishlistDrawerItems();
        this.updateCardWishlistButtons();
      }
    });

    // Listen for custom events
    document.addEventListener('order-success', (e) => {
      this.showOrderSuccessModal(e.detail);
    });

    document.addEventListener('open-cart', () => {
      this.openCartDrawer();
    });

    this.updateNavBadges();
  }

  // --- Sticky Navigation & Mobile Menu ---
  initNavbar() {
    const header = document.querySelector('.site-header');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const searchToggleBtn = document.getElementById('searchToggleBtn');
    const searchBarContainer = document.getElementById('searchBarContainer');

    // Sticky header shadow on scroll
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Mobile menu toggle
    mobileMenuBtn?.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      mobileMenuBtn.classList.toggle('open');
    });

    // Category links in nav & footer
    document.querySelectorAll('a[href="#furniture"], a[href="#women"], a[href="#girls"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const hash = link.getAttribute('href');
        const catMap = {
          '#furniture': 'furniture',
          '#women': 'women',
          '#girls': 'girls'
        };
        const catId = catMap[hash];
        if (catId) {
          store.setCategory(catId);
          document.querySelectorAll('.category-tab').forEach(t => {
            t.classList.toggle('active', t.getAttribute('data-category') === catId);
          });
          this.renderSubCategories(catId);
          
          const collectionsSection = document.getElementById('collections');
          if (collectionsSection) {
            e.preventDefault();
            collectionsSection.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });

    // Search bar toggle on mobile
    searchToggleBtn?.addEventListener('click', () => {
      searchBarContainer?.classList.toggle('active');
      if (searchBarContainer?.classList.contains('active')) {
        document.getElementById('navSearchInput')?.focus();
      }
    });
  }

  handleUrlHash() {
    const hash = window.location.hash;
    const catMap = {
      '#furniture': 'furniture',
      '#women': 'women',
      '#girls': 'girls'
    };
    const catId = catMap[hash];
    if (catId) {
      store.setCategory(catId);
      document.querySelectorAll('.category-tab').forEach(t => {
        t.classList.toggle('active', t.getAttribute('data-category') === catId);
      });
      this.renderSubCategories(catId);
    }
  }

  updateNavBadges() {
    const cartCount = store.getCartCount();
    const wishCount = store.getWishlistCount();

    const cartBadges = [
      document.getElementById('navCartCount'),
      document.getElementById('mobileNavCartCount')
    ];
    cartBadges.forEach(el => {
      if (el) {
        el.textContent = cartCount;
        el.style.display = cartCount > 0 ? 'inline-flex' : 'none';
      }
    });

    const wishBadges = [
      document.getElementById('navWishlistCount'),
      document.getElementById('mobileNavWishlistCount')
    ];
    wishBadges.forEach(el => {
      if (el) {
        el.textContent = wishCount;
        el.style.display = wishCount > 0 ? 'inline-flex' : 'none';
      }
    });
  }

  // --- Hero Slider ---
  initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('heroDots');
    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');
    if (!slides.length) return;

    // Create dots
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = `hero-dot ${i === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => this.goToSlide(i));
        dotsContainer.appendChild(dot);
      });
    }

    prevBtn?.addEventListener('click', () => this.prevSlide());
    nextBtn?.addEventListener('click', () => this.nextSlide());

    // Auto-advance
    this.startSlideInterval();

    const sliderEl = document.querySelector('.hero-section');
    sliderEl?.addEventListener('mouseenter', () => clearInterval(this.heroSlideInterval));
    sliderEl?.addEventListener('mouseleave', () => this.startSlideInterval());

    // Connect slider CTA buttons
    document.querySelectorAll('.hero-cta-order').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const prodId = btn.getAttribute('data-product-id') || 'prod-furn-1';
        store.prepareDirectOrder(prodId);
      });
    });
  }

  startSlideInterval() {
    clearInterval(this.heroSlideInterval);
    this.heroSlideInterval = setInterval(() => this.nextSlide(), 6000);
  }

  goToSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    if (!slides.length) return;

    slides[this.currentHeroSlide]?.classList.remove('active');
    dots[this.currentHeroSlide]?.classList.remove('active');

    this.currentHeroSlide = (index + slides.length) % slides.length;

    slides[this.currentHeroSlide]?.classList.add('active');
    dots[this.currentHeroSlide]?.classList.add('active');
  }

  nextSlide() {
    this.goToSlide(this.currentHeroSlide + 1);
  }

  prevSlide() {
    this.goToSlide(this.currentHeroSlide - 1);
  }

  // --- Category Tabs & Subcategories ---
  initCategoryFilters() {
    const catTabs = document.querySelectorAll('.category-tab');
    const subCatContainer = document.getElementById('subCategoryFilter');

    catTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        catTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const catId = tab.getAttribute('data-category');
        store.setCategory(catId);
        this.renderSubCategories(catId);
      });
    });

    this.renderSubCategories('all');
  }

  renderSubCategories(catId) {
    const container = document.getElementById('subCategoryFilter');
    if (!container) return;

    let subCategories = [];
    if (catId === 'furniture') {
      subCategories = [
        { id: 'all', name: 'الكل في الأثاث' },
        { id: 'sofas', name: 'صالونات وكنب زاوية' },
        { id: 'tables', name: 'طاولات قهوة ووسط' },
        { id: 'nightstands', name: 'طاولات سرير وكومودينو' }
      ];
    } else if (catId === 'women') {
      subCategories = [
        { id: 'all', name: 'الكل في الأزياء النسائية' },
        { id: 'gowns', name: 'فساتين سهرة وهو كوتور' },
        { id: 'sets', name: 'أطقم مخملية فاخرة' },
        { id: 'bags', name: 'حقائب يد وإكسسوارات' }
      ];
    } else if (catId === 'girls') {
      subCategories = [
        { id: 'all', name: 'جميع فساتين البنات' },
        { id: 'dresses', name: 'فساتين أميرات وبليسيه' }
      ];
    }

    if (subCategories.length <= 1) {
      container.style.display = 'none';
      container.innerHTML = '';
      return;
    }

    container.style.display = 'flex';
    container.innerHTML = subCategories.map(sub => `
      <button type="button" class="subcat-chip ${store.activeSubCategory === sub.id ? 'active' : ''}" data-sub="${sub.id}">
        ${sub.name}
      </button>
    `).join('');

    container.querySelectorAll('.subcat-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        container.querySelectorAll('.subcat-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        store.setSubCategory(chip.getAttribute('data-sub'));
      });
    });
  }

  // --- Search & Sorting ---
  initSearchAndSort() {
    const searchInputs = [
      document.getElementById('navSearchInput'),
      document.getElementById('headerSearchInput')
    ];
    const sortSelect = document.getElementById('sortSelect');
    const priceSlider = document.getElementById('priceRangeSlider');
    const priceDisplay = document.getElementById('priceRangeDisplay');

    searchInputs.forEach(input => {
      input?.addEventListener('input', (e) => {
        store.setSearchQuery(e.target.value);
        // Sync both inputs
        searchInputs.forEach(inp => {
          if (inp && inp !== e.target) inp.value = e.target.value;
        });
      });
    });

    sortSelect?.addEventListener('change', (e) => {
      store.setSortBy(e.target.value);
    });

    priceSlider?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      if (priceDisplay) {
        priceDisplay.textContent = `${val.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`;
      }
      store.setMaxPrice(val);
    });
  }

  // --- Render Products Grid ---
  renderProducts() {
    const grid = document.getElementById('productsGrid');
    const countEl = document.getElementById('productResultsCount');
    const emptyState = document.getElementById('productsEmptyState');
    if (!grid) return;

    const products = store.getFilteredProducts();

    if (countEl) {
      countEl.textContent = `${products.length} قطعة معروضة`;
    }

    if (products.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    grid.innerHTML = products.map(p => {
      const isWish = store.isInWishlist(p.id);
      const categoryName = CATEGORIES.find(c => c.id === p.category)?.nameAr || '';
      const hasDiscount = p.oldPrice && p.oldPrice > p.price;
      const discountPercent = hasDiscount ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;

      return `
        <article class="product-card" data-id="${p.id}" data-category="${p.category}">
          <div class="product-image-container">
            <img src="${p.primaryImage}" alt="${p.titleAr}" class="product-img primary-img" loading="lazy" />
            ${p.gallery.length > 1 ? `
              <img src="${p.gallery[1]}" alt="${p.titleAr}" class="product-img hover-img" loading="lazy" />
            ` : ''}

            <!-- Badges -->
            <div class="product-badge-group">
              ${p.badge ? `<span class="product-badge luxury-badge">${p.badge}</span>` : ''}
              ${hasDiscount ? `<span class="product-badge discount-badge">-${discountPercent}%</span>` : ''}
            </div>

            <!-- Top Actions -->
            <button type="button" class="wishlist-btn ${isWish ? 'active' : ''}" data-id="${p.id}" aria-label="Add to wishlist" title="إضافة إلى قائمة الأمنيات">
              <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>

            <!-- Quick Action Overlay -->
            <div class="product-overlay-actions">
              <button type="button" class="overlay-quick-view-btn" data-id="${p.id}">
                <i class="fa-regular fa-eye"></i>
                <span>معاينة سريعة</span>
              </button>
            </div>
          </div>

          <div class="product-card-body">
            <div class="product-card-category">${categoryName}</div>
            <h3 class="product-card-title" title="${p.titleAr}">
              <a href="#" class="product-link" data-id="${p.id}">${p.titleAr}</a>
            </h3>

            <!-- Rating & Reviews -->
            <div class="product-rating-row">
              <div class="star-rating">
                ${this.renderStars(p.rating)}
              </div>
              <span class="reviews-count">(${p.reviewsCount} تقييم)</span>
            </div>

            <!-- Color Swatches Preview -->
            ${p.colors && p.colors.length ? `
              <div class="color-swatches-preview">
                ${p.colors.map((c, i) => `
                  <span class="color-swatch-dot ${i === 0 ? 'selected' : ''}" style="background:${c.hex}" title="${c.name}"></span>
                `).join('')}
              </div>
            ` : ''}

            <!-- Price -->
            <div class="product-card-pricing">
              <span class="current-price">${p.price.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}</span>
              ${hasDiscount ? `<span class="old-price">${p.oldPrice.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}</span>` : ''}
            </div>

            <!-- Prominent Action Buttons -->
            <div class="product-card-actions">
              <button type="button" class="btn-order-now ripple" data-id="${p.id}">
                <i class="fa-brands fa-whatsapp"></i>
                <span>اطلب الآن</span>
              </button>
              
              <button type="button" class="btn-add-cart" data-id="${p.id}" title="أضف إلى السلة">
                <i class="fa-solid fa-bag-shopping"></i>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    this.bindProductCardEvents();
  }

  renderStars(rating) {
    let stars = '';
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    for (let i = 0; i < full; i++) {
      stars += '<i class="fa-solid fa-star"></i>';
    }
    if (half) {
      stars += '<i class="fa-solid fa-star-half-stroke"></i>';
    }
    const empty = 5 - full - (half ? 1 : 0);
    for (let i = 0; i < empty; i++) {
      stars += '<i class="fa-regular fa-star"></i>';
    }
    return stars;
  }

  bindProductCardEvents() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    // "Order Now" Prominent Button -> Opens Slide-Over Checkout Drawer
    grid.querySelectorAll('.btn-order-now').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const prodId = btn.getAttribute('data-id');
        store.prepareDirectOrder(prodId);
      });
    });

    // "Add to Cart" Button
    grid.querySelectorAll('.btn-add-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const prodId = btn.getAttribute('data-id');
        store.addToCart(prodId, 1);
        this.showToast('تمت إضافة القطعة الفاخرة إلى حقيبة التسوق ✨', 'success');
      });
    });

    // Wishlist Toggle Button
    grid.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const prodId = btn.getAttribute('data-id');
        const added = store.toggleWishlist(prodId);
        if (added) {
          btn.classList.add('active');
          btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
          this.showToast('تم الحفظ في قائمة الأمنيات المفضلة ❤️', 'info');
        } else {
          btn.classList.remove('active');
          btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
          this.showToast('تمت الإزالة من قائمة الأمنيات', 'info');
        }
      });
    });

    // Quick View Buttons & Product Title clicks
    grid.querySelectorAll('.overlay-quick-view-btn, .product-link').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const prodId = el.getAttribute('data-id');
        this.openQuickView(prodId);
      });
    });
  }

  updateCardWishlistButtons() {
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      const prodId = btn.getAttribute('data-id');
      const isWish = store.isInWishlist(prodId);
      btn.classList.toggle('active', isWish);
      btn.innerHTML = `<i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
    });
  }

  // --- Quick View Modal ---
  initQuickViewModal() {
    const modal = document.getElementById('quickViewModal');
    const closeBtn = document.getElementById('closeQuickViewBtn');
    const backdrop = document.getElementById('quickViewBackdrop');

    closeBtn?.addEventListener('click', () => this.closeQuickView());
    backdrop?.addEventListener('click', () => this.closeQuickView());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal?.classList.contains('active')) {
        this.closeQuickView();
      }
    });
  }

  openQuickView(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    this.quickViewProduct = product;
    this.quickViewSelectedOption = product.options?.values?.[0] || null;
    this.quickViewSelectedColor = product.colors?.[0] || null;
    this.quickViewQuantity = 1;

    const modal = document.getElementById('quickViewModal');
    const content = document.getElementById('quickViewContent');
    if (!modal || !content) return;

    const categoryName = CATEGORIES.find(c => c.id === product.category)?.nameAr || '';
    const hasDiscount = product.oldPrice && product.oldPrice > product.price;

    content.innerHTML = `
      <div class="qv-grid">
        <!-- Gallery Section -->
        <div class="qv-gallery">
          <div class="qv-main-image-box">
            <img id="qvMainImg" src="${product.primaryImage}" alt="${product.titleAr}" class="qv-main-img" />
            ${product.badge ? `<span class="qv-badge">${product.badge}</span>` : ''}
          </div>
          ${product.gallery.length > 1 ? `
            <div class="qv-thumbnails-row">
              ${product.gallery.map((img, i) => `
                <button type="button" class="qv-thumb-btn ${i === 0 ? 'active' : ''}" data-src="${img}">
                  <img src="${img}" alt="${product.titleAr} ${i + 1}" />
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <!-- Details Section -->
        <div class="qv-details">
          <div class="qv-category-tag">${categoryName}</div>
          <h2 class="qv-title">${product.titleAr}</h2>
          <p class="qv-sku">رمز المنتج: <strong>${product.sku}</strong></p>

          <!-- Rating -->
          <div class="qv-rating-row">
            <div class="star-rating">${this.renderStars(product.rating)}</div>
            <span class="qv-reviews">(${product.reviewsCount} تقييم زبون حقيقي)</span>
            <span class="qv-stock-badge"><i class="fa-solid fa-circle-check"></i> متوفر في المخزون (شحن فوري)</span>
          </div>

          <!-- Price -->
          <div class="qv-price-box">
            <span class="qv-current-price" id="qvPrice">${(product.price + (this.quickViewSelectedOption?.priceDiff || 0)).toLocaleString('fr-FR')} ${STORE_CONFIG.currency}</span>
            ${hasDiscount ? `<span class="qv-old-price">${product.oldPrice.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}</span>` : ''}
          </div>

          <!-- Description -->
          <p class="qv-description">${product.descriptionAr}</p>

          <!-- Options Selector (Size / Configuration) -->
          ${product.options ? `
            <div class="qv-option-group">
              <label class="qv-option-label">${product.options.label}:</label>
              <div class="qv-option-pills">
                ${product.options.values.map((val, idx) => `
                  <button type="button" class="qv-opt-pill ${idx === 0 ? 'selected' : ''}" data-index="${idx}">
                    ${val.name}
                    ${val.priceDiff !== 0 ? ` (${val.priceDiff > 0 ? '+' : ''}${val.priceDiff.toLocaleString('fr-FR')} ${STORE_CONFIG.currency})` : ''}
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Color Selector -->
          ${product.colors && product.colors.length ? `
            <div class="qv-option-group">
              <label class="qv-option-label">اللون المختار: <span id="qvSelectedColorName">${product.colors[0].name}</span></label>
              <div class="qv-color-swatches">
                ${product.colors.map((c, idx) => `
                  <button type="button" class="qv-color-btn ${idx === 0 ? 'selected' : ''}" style="background:${c.hex}" data-index="${idx}" title="${c.name}"></button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Specs Table -->
          <div class="qv-specs-box">
            <h4 class="qv-specs-title">مواصفات القطعة الفاخرة</h4>
            <div class="qv-specs-grid">
              ${Object.entries(product.specs || {}).map(([key, val]) => `
                <div class="qv-spec-item">
                  <span class="qv-spec-key">${key}:</span>
                  <span class="qv-spec-val">${val}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Quantity & Purchase Actions -->
          <div class="qv-actions-box">
            <div class="qv-qty-selector">
              <button type="button" class="qv-qty-btn" id="qvQtyMinus"><i class="fa-solid fa-minus"></i></button>
              <span class="qv-qty-val" id="qvQtyVal">1</span>
              <button type="button" class="qv-qty-btn" id="qvQtyPlus"><i class="fa-solid fa-plus"></i></button>
            </div>

            <!-- Prominent Order Now Button -->
            <button type="button" class="qv-btn-order-now ripple" id="qvOrderNowBtn">
              <i class="fa-brands fa-whatsapp"></i>
              <span>اطلب الآن مباشرة (توصيل 58 ولاية)</span>
            </button>

            <!-- Add to Cart -->
            <button type="button" class="qv-btn-add-cart" id="qvAddCartBtn" title="أضف إلى السلة">
              <i class="fa-solid fa-bag-shopping"></i>
              <span>إضافة للسلة</span>
            </button>
          </div>

          <!-- Trust Badges -->
          <div class="qv-trust-badges">
            <div class="trust-badge-item">
              <i class="fa-solid fa-truck-fast"></i>
              <span>توصيل لكافة الولايات 58</span>
            </div>
            <div class="trust-badge-item">
              <i class="fa-solid fa-hand-holding-dollar"></i>
              <span>الدفع عند الاستلام</span>
            </div>
            <div class="trust-badge-item">
              <i class="fa-solid fa-shield-halved"></i>
              <span>ضمان أصالة وجودة 100%</span>
            </div>
          </div>
        </div>
      </div>
    `;

    // Hook Thumbnail gallery
    content.querySelectorAll('.qv-thumb-btn').forEach(thumb => {
      thumb.addEventListener('click', () => {
        content.querySelectorAll('.qv-thumb-btn').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        const mainImg = document.getElementById('qvMainImg');
        if (mainImg) mainImg.src = thumb.getAttribute('data-src');
      });
    });

    // Hook Options selector
    content.querySelectorAll('.qv-opt-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        content.querySelectorAll('.qv-opt-pill').forEach(p => p.classList.remove('selected'));
        pill.classList.add('selected');
        const idx = parseInt(pill.getAttribute('data-index'), 10);
        this.quickViewSelectedOption = product.options.values[idx];
        const newPrice = product.price + (this.quickViewSelectedOption.priceDiff || 0);
        const priceEl = document.getElementById('qvPrice');
        if (priceEl) priceEl.textContent = `${newPrice.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`;
      });
    });

    // Hook Colors selector
    content.querySelectorAll('.qv-color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        content.querySelectorAll('.qv-color-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        this.quickViewSelectedColor = product.colors[idx];
        const label = document.getElementById('qvSelectedColorName');
        if (label) label.textContent = this.quickViewSelectedColor.name;
      });
    });

    // Hook Quantity counter
    const qtyValEl = document.getElementById('qvQtyVal');
    document.getElementById('qvQtyMinus')?.addEventListener('click', () => {
      if (this.quickViewQuantity > 1) {
        this.quickViewQuantity--;
        if (qtyValEl) qtyValEl.textContent = this.quickViewQuantity;
      }
    });

    document.getElementById('qvQtyPlus')?.addEventListener('click', () => {
      this.quickViewQuantity++;
      if (qtyValEl) qtyValEl.textContent = this.quickViewQuantity;
    });

    // Prominent "Order Now" action from inside Modal
    document.getElementById('qvOrderNowBtn')?.addEventListener('click', () => {
      this.closeQuickView();
      store.prepareDirectOrder(product.id, {
        selectedOption: this.quickViewSelectedOption,
        selectedColor: this.quickViewSelectedColor,
        quantity: this.quickViewQuantity
      });
    });

    // "Add to Cart" action
    document.getElementById('qvAddCartBtn')?.addEventListener('click', () => {
      store.addToCart(product.id, this.quickViewQuantity, {
        selectedOption: this.quickViewSelectedOption,
        selectedColor: this.quickViewSelectedColor
      });
      this.showToast('تمت إضافة المنتج إلى حقيبة التسوق بنجاح ✨', 'success');
      this.closeQuickView();
    });

    modal.classList.add('active');
    document.body.classList.add('modal-open');
  }

  closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    if (!modal) return;
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  // --- Cart Drawer ---
  initCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    const openBtns = [
      document.getElementById('navCartBtn'),
      document.getElementById('mobileNavCartBtn')
    ];
    const closeBtn = document.getElementById('closeCartBtn');
    const checkoutBtn = document.getElementById('cartCheckoutBtn');

    openBtns.forEach(btn => btn?.addEventListener('click', () => this.openCartDrawer()));
    closeBtn?.addEventListener('click', () => this.closeCartDrawer());
    backdrop?.addEventListener('click', () => this.closeCartDrawer());

    checkoutBtn?.addEventListener('click', () => {
      this.closeCartDrawer();
      store.prepareCartCheckout();
    });
  }

  openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    this.renderCartDrawerItems();
    drawer?.classList.add('active');
    backdrop?.classList.add('active');
    document.body.classList.add('drawer-open');
  }

  closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    drawer?.classList.remove('active');
    backdrop?.classList.remove('active');
    document.body.classList.remove('drawer-open');
  }

  renderCartDrawerItems() {
    const listEl = document.getElementById('cartItemsList');
    const totalEl = document.getElementById('cartDrawerTotal');
    const emptyEl = document.getElementById('cartEmptyState');
    const footerEl = document.getElementById('cartDrawerFooter');
    if (!listEl) return;

    const items = store.cart;
    const total = store.getCartTotal();

    if (totalEl) totalEl.textContent = `${total.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`;

    if (items.length === 0) {
      listEl.innerHTML = '';
      if (emptyEl) emptyEl.style.display = 'block';
      if (footerEl) footerEl.style.display = 'none';
      return;
    }

    if (emptyEl) emptyEl.style.display = 'none';
    if (footerEl) footerEl.style.display = 'block';

    listEl.innerHTML = items.map(item => `
      <div class="cart-drawer-item">
        <img src="${item.product.primaryImage}" alt="${item.product.titleAr}" class="cart-drawer-thumb" />
        <div class="cart-drawer-item-details">
          <h4 class="cart-item-title">${item.product.titleAr}</h4>
          <div class="cart-item-opts">
            ${item.selectedOption ? `<span>${item.selectedOption.name}</span>` : ''}
            ${item.selectedColor ? `<span>اللون: ${item.selectedColor.name}</span>` : ''}
          </div>
          <div class="cart-item-price">${(item.unitPrice * item.quantity).toLocaleString('fr-FR')} ${STORE_CONFIG.currency}</div>
          
          <div class="cart-item-bottom-row">
            <div class="qty-counter mini">
              <button type="button" class="qty-btn" data-action="minus" data-key="${item.key}"><i class="fa-solid fa-minus"></i></button>
              <span class="qty-number">${item.quantity}</span>
              <button type="button" class="qty-btn" data-action="plus" data-key="${item.key}"><i class="fa-solid fa-plus"></i></button>
            </div>
            
            <button type="button" class="btn-remove-item" data-key="${item.key}" title="حذف">
              <i class="fa-regular fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Hook quantity and remove events
    listEl.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        const action = btn.getAttribute('data-action');
        const item = store.cart.find(i => i.key === key);
        if (!item) return;
        const newQty = action === 'plus' ? item.quantity + 1 : item.quantity - 1;
        store.updateCartQuantity(key, newQty);
      });
    });

    listEl.querySelectorAll('.btn-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        store.removeFromCart(key);
      });
    });
  }

  // --- Wishlist Drawer ---
  initWishlistDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    const backdrop = document.getElementById('wishlistBackdrop');
    const openBtns = [
      document.getElementById('navWishlistBtn'),
      document.getElementById('mobileNavWishlistBtn')
    ];
    const closeBtn = document.getElementById('closeWishlistBtn');

    openBtns.forEach(btn => btn?.addEventListener('click', () => this.openWishlistDrawer()));
    closeBtn?.addEventListener('click', () => this.closeWishlistDrawer());
    backdrop?.addEventListener('click', () => this.closeWishlistDrawer());
  }

  openWishlistDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    const backdrop = document.getElementById('wishlistBackdrop');
    this.renderWishlistDrawerItems();
    drawer?.classList.add('active');
    backdrop?.classList.add('active');
    document.body.classList.add('drawer-open');
  }

  closeWishlistDrawer() {
    const drawer = document.getElementById('wishlistDrawer');
    const backdrop = document.getElementById('wishlistBackdrop');
    drawer?.classList.remove('active');
    backdrop?.classList.remove('active');
    document.body.classList.remove('drawer-open');
  }

  renderWishlistDrawerItems() {
    const listEl = document.getElementById('wishlistItemsList');
    const emptyEl = document.getElementById('wishlistEmptyState');
    if (!listEl) return;

    const ids = store.wishlist;
    const items = PRODUCTS.filter(p => ids.includes(p.id));

    if (items.length === 0) {
      listEl.innerHTML = '';
      if (emptyEl) emptyEl.style.display = 'block';
      return;
    }

    if (emptyEl) emptyEl.style.display = 'none';

    listEl.innerHTML = items.map(p => `
      <div class="wishlist-drawer-item">
        <img src="${p.primaryImage}" alt="${p.titleAr}" class="wishlist-thumb" />
        <div class="wishlist-item-info">
          <h4 class="wishlist-item-title">${p.titleAr}</h4>
          <div class="wishlist-item-price">${p.price.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}</div>
          
          <div class="wishlist-item-actions">
            <button type="button" class="btn-wish-order" data-id="${p.id}">
              <i class="fa-brands fa-whatsapp"></i>
              <span>طلب مباشر</span>
            </button>
            <button type="button" class="btn-wish-remove" data-id="${p.id}" title="إزالة">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('.btn-wish-order').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        this.closeWishlistDrawer();
        store.prepareDirectOrder(id);
      });
    });

    listEl.querySelectorAll('.btn-wish-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        store.toggleWishlist(id);
      });
    });
  }

  // --- Order Success Modal ---
  initOrderSuccessModal() {
    const modal = document.getElementById('orderSuccessModal');
    const closeBtn = document.getElementById('closeOrderSuccessBtn');
    const backdrop = document.getElementById('orderSuccessBackdrop');

    closeBtn?.addEventListener('click', () => {
      modal?.classList.remove('active');
      backdrop?.classList.remove('active');
      document.body.classList.remove('modal-open');
    });

    backdrop?.addEventListener('click', () => {
      modal?.classList.remove('active');
      backdrop?.classList.remove('active');
      document.body.classList.remove('modal-open');
    });
  }

  showOrderSuccessModal(orderData) {
    const modal = document.getElementById('orderSuccessModal');
    const backdrop = document.getElementById('orderSuccessBackdrop');
    const refEl = document.getElementById('successOrderRef');
    const nameEl = document.getElementById('successCustomerName');
    const phoneEl = document.getElementById('successCustomerPhone');
    const wilayaEl = document.getElementById('successCustomerWilaya');
    const totalEl = document.getElementById('successOrderTotal');
    const waLinkEl = document.getElementById('successWhatsAppBtn');

    if (refEl) refEl.textContent = orderData.orderRef;
    if (nameEl) nameEl.textContent = `${orderData.customer.firstName} ${orderData.customer.lastName}`;
    if (phoneEl) phoneEl.textContent = orderData.customer.phone;
    if (wilayaEl) wilayaEl.textContent = orderData.wilaya;
    if (totalEl) totalEl.textContent = `${orderData.total.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`;
    if (waLinkEl) waLinkEl.href = orderData.waUrl;

    modal?.classList.add('active');
    backdrop?.classList.add('active');
    document.body.classList.add('modal-open');

    // Trigger visual confetti
    this.launchConfetti();
  }

  launchConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;
    container.innerHTML = '';

    const colors = ['#d4af37', '#0b4d3c', '#e7dec8', '#ffffff', '#2a8264'];
    for (let i = 0; i < 40; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = `${Math.random() * 1.5}s`;
      piece.style.animationDuration = `${2 + Math.random() * 2}s`;
      container.appendChild(piece);
    }
  }

  // --- Customer Reviews ---
  initReviews() {
    const container = document.getElementById('reviewsContainer');
    if (!container) return;

    container.innerHTML = REVIEWS.map(r => `
      <div class="review-card">
        <div class="review-header">
          <div class="reviewer-avatar">
            <i class="fa-solid fa-user-check"></i>
          </div>
          <div class="reviewer-meta">
            <h4 class="reviewer-name">${r.name}</h4>
            <span class="reviewer-location"><i class="fa-solid fa-location-dot"></i> ${r.location}</span>
          </div>
        </div>
        <div class="review-rating">
          ${this.renderStars(r.rating)}
          <span class="review-verified"><i class="fa-solid fa-circle-check"></i> مشترٍ موثق</span>
        </div>
        <div class="review-product-tag">
          <i class="fa-solid fa-bag-shopping"></i> القطعة: ${r.product}
        </div>
        <p class="review-comment">"${r.comment}"</p>
        <span class="review-date">${r.date}</span>
      </div>
    `).join('');
  }

  // --- FAQs ---
  initFAQ() {
    const container = document.getElementById('faqContainer');
    if (!container) return;

    container.innerHTML = FAQS.map((faq, idx) => `
      <div class="faq-item ${idx === 0 ? 'active' : ''}">
        <button type="button" class="faq-question">
          <span>${faq.qAr}</span>
          <i class="fa-solid fa-chevron-down faq-icon"></i>
        </button>
        <div class="faq-answer">
          <p>${faq.aAr}</p>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        item.classList.toggle('active');
      });
    });
  }

  // --- Floating VIP Contact Widget ---
  initFloatingContact() {
    const waFloat = document.getElementById('floatingWhatsApp');
    if (waFloat) {
      const defaultMsg = encodeURIComponent("مرحباً ALVORA House، أرغب في الاستفسار عن التشكيلة الفاخرة وخدمة التوصيل.");
      waFloat.href = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${defaultMsg}`;
    }
  }

  // --- Toast Notifications ---
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
    toast.innerHTML = `
      <i class="fa-solid ${icon}"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }
}

// Robust defensive application bootstrap
function launchAlvora() {
  if (window.__ALVORA_APP__) return;
  const app = new AlvoraApp();
  app.init();
  window.__ALVORA_APP__ = app;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', launchAlvora);
} else {
  launchAlvora();
}
