// ALVORA House - Store State Management
import { PRODUCTS, WILAYAS, STORE_CONFIG } from './data.js';

class Store {
  constructor() {
    this.cart = this.loadFromStorage('alvora_cart', []);
    this.wishlist = this.loadFromStorage('alvora_wishlist', []);
    this.currentOrder = null; // Holds the item being directly checked out
    this.activeCategory = 'all';
    this.activeSubCategory = 'all';
    this.searchQuery = '';
    this.sortBy = 'featured';
    this.maxPrice = 250000;
    this.language = this.loadFromStorage('alvora_lang', 'ar');
    this.listeners = new Set();
  }

  loadFromStorage(key, fallback) {
    try {
      if (typeof localStorage === 'undefined') return fallback;
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (e) {
      console.warn('Storage read failed', e);
      return fallback;
    }
  }

  saveToStorage(key, value) {
    try {
      if (typeof localStorage === 'undefined') return;
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage write failed', e);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify(event, payload) {
    this.listeners.forEach(fn => fn(event, payload));
  }

  // --- Filtering & Searching ---
  setCategory(catId) {
    this.activeCategory = catId;
    this.activeSubCategory = 'all';
    this.notify('filter-changed');
  }

  setSubCategory(subId) {
    this.activeSubCategory = subId;
    this.notify('filter-changed');
  }

  setSearchQuery(q) {
    this.searchQuery = q.trim().toLowerCase();
    this.notify('filter-changed');
  }

  setSortBy(sort) {
    this.sortBy = sort;
    this.notify('filter-changed');
  }

  setMaxPrice(price) {
    this.maxPrice = price;
    this.notify('filter-changed');
  }

  getFilteredProducts() {
    return PRODUCTS.filter(prod => {
      // Category check
      if (this.activeCategory !== 'all' && prod.category !== this.activeCategory) {
        return false;
      }
      // Subcategory check
      if (this.activeSubCategory !== 'all' && prod.subCategory !== this.activeSubCategory) {
        return false;
      }
      // Price check
      if (prod.price > this.maxPrice) {
        return false;
      }
      // Search check
      if (this.searchQuery) {
        const titleAr = (prod.titleAr || '').toLowerCase();
        const titleEn = (prod.titleEn || '').toLowerCase();
        const descAr = (prod.descriptionAr || '').toLowerCase();
        const descEn = (prod.descriptionEn || '').toLowerCase();
        const sku = (prod.sku || '').toLowerCase();
        const match = titleAr.includes(this.searchQuery) ||
                      titleEn.includes(this.searchQuery) ||
                      descAr.includes(this.searchQuery) ||
                      descEn.includes(this.searchQuery) ||
                      sku.includes(this.searchQuery);
        if (!match) return false;
      }
      return true;
    }).sort((a, b) => {
      switch (this.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return b.badge ? 1 : -1;
        case 'featured':
        default:
          return 0;
      }
    });
  }

  // --- Direct Order Setup (for "Order Now" action) ---
  prepareDirectOrder(productId, options = {}) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return null;

    const selectedOption = options.selectedOption || (product.options?.values?.[0] || null);
    const selectedColor = options.selectedColor || (product.colors?.[0] || null);
    const quantity = options.quantity || 1;
    const unitPrice = product.price + (selectedOption?.priceDiff || 0);

    this.currentOrder = {
      isCartCheckout: false,
      product,
      selectedOption,
      selectedColor,
      quantity,
      unitPrice,
      totalPrice: unitPrice * quantity,
      deliveryType: 'home', // 'home' | 'desk'
      selectedWilayaId: 16, // Default: Algiers (16)
      deliveryFee: 450,
      customer: {
        firstName: '',
        lastName: '',
        phone: '',
        wilaya: '16 - الجزائر العاصمة',
        address: '',
        notes: ''
      }
    };

    this.notify('direct-order-prepared', this.currentOrder);
    return this.currentOrder;
  }

  // --- Prepare Cart Checkout ---
  prepareCartCheckout() {
    if (this.cart.length === 0) return null;

    const subtotal = this.getCartTotal();
    this.currentOrder = {
      isCartCheckout: true,
      items: [...this.cart],
      quantity: this.getCartCount(),
      unitPrice: subtotal,
      totalPrice: subtotal,
      deliveryType: 'home',
      selectedWilayaId: 16,
      deliveryFee: subtotal >= STORE_CONFIG.freeShippingThreshold ? 0 : 450,
      customer: {
        firstName: '',
        lastName: '',
        phone: '',
        wilaya: '16 - الجزائر العاصمة',
        address: '',
        notes: ''
      }
    };

    this.notify('cart-checkout-prepared', this.currentOrder);
    return this.currentOrder;
  }

  updateOrderCustomer(fields) {
    if (!this.currentOrder) return;
    this.currentOrder.customer = { ...this.currentOrder.customer, ...fields };
  }

  updateOrderOptions({ option, color, quantity, deliveryType, wilayaId }) {
    if (!this.currentOrder) return;

    if (option !== undefined && !this.currentOrder.isCartCheckout) {
      this.currentOrder.selectedOption = option;
      this.currentOrder.unitPrice = this.currentOrder.product.price + (option?.priceDiff || 0);
    }

    if (color !== undefined) {
      this.currentOrder.selectedColor = color;
    }

    if (quantity !== undefined && quantity >= 1) {
      this.currentOrder.quantity = quantity;
    }

    if (deliveryType !== undefined) {
      this.currentOrder.deliveryType = deliveryType;
    }

    if (wilayaId !== undefined) {
      this.currentOrder.selectedWilayaId = parseInt(wilayaId, 10);
    }

    // Recalculate totals and shipping
    const wilaya = WILAYAS.find(w => w.id === this.currentOrder.selectedWilayaId) || WILAYAS[15]; // Default Alger
    this.currentOrder.customer.wilaya = wilaya.nameAr;

    let subtotal = 0;
    if (this.currentOrder.isCartCheckout) {
      subtotal = this.getCartTotal();
    } else {
      subtotal = this.currentOrder.unitPrice * this.currentOrder.quantity;
    }

    // Shipping calculation
    if (subtotal >= STORE_CONFIG.freeShippingThreshold) {
      this.currentOrder.deliveryFee = 0;
    } else {
      this.currentOrder.deliveryFee = this.currentOrder.deliveryType === 'home' ? wilaya.homeFee : wilaya.deskFee;
    }

    this.currentOrder.totalPrice = subtotal + this.currentOrder.deliveryFee;
    this.notify('order-updated', this.currentOrder);
  }

  // --- Cart Management ---
  addToCart(productId, quantity = 1, options = {}) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const opt = options.selectedOption || (product.options?.values?.[0] || null);
    const col = options.selectedColor || (product.colors?.[0] || null);
    const key = `${productId}-${opt?.name || ''}-${col?.name || ''}`;

    const existingIndex = this.cart.findIndex(item => item.key === key);
    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += quantity;
    } else {
      this.cart.push({
        key,
        productId,
        product,
        selectedOption: opt,
        selectedColor: col,
        quantity,
        unitPrice: product.price + (opt?.priceDiff || 0)
      });
    }

    this.saveToStorage('alvora_cart', this.cart);
    this.notify('cart-updated', this.cart);
  }

  removeFromCart(key) {
    this.cart = this.cart.filter(item => item.key !== key);
    this.saveToStorage('alvora_cart', this.cart);
    this.notify('cart-updated', this.cart);
  }

  updateCartQuantity(key, quantity) {
    if (quantity <= 0) {
      this.removeFromCart(key);
      return;
    }
    const item = this.cart.find(i => i.key === key);
    if (item) {
      item.quantity = quantity;
      this.saveToStorage('alvora_cart', this.cart);
      this.notify('cart-updated', this.cart);
    }
  }

  clearCart() {
    this.cart = [];
    this.saveToStorage('alvora_cart', this.cart);
    this.notify('cart-updated', this.cart);
  }

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  getCartTotal() {
    return this.cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  }

  // --- Wishlist Management ---
  toggleWishlist(productId) {
    const index = this.wishlist.indexOf(productId);
    if (index > -1) {
      this.wishlist.splice(index, 1);
    } else {
      this.wishlist.push(productId);
    }
    this.saveToStorage('alvora_wishlist', this.wishlist);
    this.notify('wishlist-updated', this.wishlist);
    return index === -1; // true if added, false if removed
  }

  isInWishlist(productId) {
    return this.wishlist.includes(productId);
  }

  getWishlistCount() {
    return this.wishlist.length;
  }
}

export const store = new Store();
