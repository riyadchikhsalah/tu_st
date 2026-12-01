// ALVORA House - Interactive Checkout & WhatsApp Order Engine
import { STORE_CONFIG, WILAYAS } from './data.js';
import { store } from './store.js';

export class CheckoutDrawer {
  constructor() {
    this.drawerEl = document.getElementById('checkoutDrawer');
    this.backdropEl = document.getElementById('checkoutBackdrop');
    this.formEl = document.getElementById('checkoutForm');
    this.closeBtn = document.getElementById('closeCheckoutBtn');
    this.confirmBtn = document.getElementById('confirmOrderBtn');
    
    // Product summary containers
    this.itemPreviewEl = document.getElementById('checkoutItemPreview');
    this.subtotalEl = document.getElementById('checkoutSubtotal');
    this.shippingEl = document.getElementById('checkoutShipping');
    this.totalEl = document.getElementById('checkoutTotal');
    this.freeShippingNoticeEl = document.getElementById('freeShippingNotice');

    // Form inputs
    this.firstNameInput = document.getElementById('orderFirstName');
    this.lastNameInput = document.getElementById('orderLastName');
    this.phoneInput = document.getElementById('orderPhone');
    this.wilayaSelect = document.getElementById('orderWilaya');
    this.addressInput = document.getElementById('orderAddress');
    this.deliveryTypeRadios = document.querySelectorAll('input[name="deliveryType"]');
    this.notesInput = document.getElementById('orderNotes');

    this.init();
  }

  init() {
    if (!this.drawerEl) return;

    // Populate 58 Wilayas dropdown
    this.populateWilayas();

    // Event listeners
    this.closeBtn?.addEventListener('click', () => this.close());
    this.backdropEl?.addEventListener('click', () => this.close());

    // Listen to form changes to update pricing dynamically
    this.wilayaSelect?.addEventListener('change', (e) => {
      store.updateOrderOptions({ wilayaId: e.target.value });
    });

    this.deliveryTypeRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        store.updateOrderOptions({ deliveryType: e.target.value });
      });
    });

    // Form submission / Confirm Order
    this.confirmBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      this.handleOrderSubmission();
    });

    // Subscribe to store order updates
    store.subscribe((event, data) => {
      if (event === 'direct-order-prepared' || event === 'cart-checkout-prepared') {
        this.renderOrder(data);
        this.open();
      } else if (event === 'order-updated') {
        this.updatePricingDisplay(data);
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.close();
      }
    });
  }

  populateWilayas() {
    if (!this.wilayaSelect) return;
    this.wilayaSelect.innerHTML = WILAYAS.map(w => `
      <option value="${w.id}" ${w.id === 16 ? 'selected' : ''}>
        ${w.nameAr} (${w.nameFr.split(' - ')[1]})
      </option>
    `).join('');
  }

  open() {
    this.drawerEl.classList.add('active');
    this.backdropEl.classList.add('active');
    document.body.classList.add('drawer-open');

    // Auto-focus first input smoothly
    setTimeout(() => {
      this.firstNameInput?.focus();
    }, 300);
  }

  close() {
    this.drawerEl.classList.remove('active');
    this.backdropEl.classList.remove('active');
    document.body.classList.remove('drawer-open');
    this.clearValidationErrors();
  }

  isOpen() {
    return this.drawerEl.classList.contains('active');
  }

  renderOrder(order) {
    if (!order) return;

    // Set initial wilaya in select
    if (this.wilayaSelect) {
      this.wilayaSelect.value = order.selectedWilayaId || 16;
    }

    // Set initial delivery type
    this.deliveryTypeRadios.forEach(r => {
      r.checked = r.value === order.deliveryType;
    });

    // Render Preview
    if (order.isCartCheckout) {
      this.renderCartPreview(order);
    } else {
      this.renderSingleProductPreview(order);
    }

    this.updatePricingDisplay(order);
  }

  renderSingleProductPreview(order) {
    const p = order.product;
    const optLabel = order.selectedOption ? ` • ${order.selectedOption.name}` : '';
    const colLabel = order.selectedColor ? ` • ${order.selectedColor.name}` : '';

    this.itemPreviewEl.innerHTML = `
      <div class="checkout-product-card">
        <img src="${p.primaryImage}" alt="${p.titleAr}" class="checkout-thumb" />
        <div class="checkout-product-info">
          <div class="checkout-tag">${p.badge || 'ألڤورا هاوس'}</div>
          <h4 class="checkout-product-title">${p.titleAr}</h4>
          <p class="checkout-product-sku">رمز المنتج: <span>${p.sku}</span></p>
          <div class="checkout-selection-details">
            <span class="selection-pill">${optLabel.replace(' • ', '') || 'مقاس قياسي'}</span>
            ${order.selectedColor ? `
              <span class="selection-pill color-pill">
                <span class="color-dot" style="background:${order.selectedColor.hex}"></span>
                ${order.selectedColor.name}
              </span>
            ` : ''}
          </div>
          
          <div class="checkout-price-qty-row">
            <div class="checkout-unit-price">${order.unitPrice.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}</div>
            
            <div class="qty-counter">
              <button type="button" class="qty-btn" id="drawerQtyMinus" aria-label="Decrease quantity">
                <i class="fa-solid fa-minus"></i>
              </button>
              <span class="qty-number" id="drawerQtyValue">${order.quantity}</span>
              <button type="button" class="qty-btn" id="drawerQtyPlus" aria-label="Increase quantity">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Hook quantity buttons
    document.getElementById('drawerQtyMinus')?.addEventListener('click', () => {
      if (order.quantity > 1) {
        store.updateOrderOptions({ quantity: order.quantity - 1 });
        const valEl = document.getElementById('drawerQtyValue');
        if (valEl) valEl.textContent = order.quantity;
      }
    });

    document.getElementById('drawerQtyPlus')?.addEventListener('click', () => {
      store.updateOrderOptions({ quantity: order.quantity + 1 });
      const valEl = document.getElementById('drawerQtyValue');
      if (valEl) valEl.textContent = order.quantity;
    });
  }

  renderCartPreview(order) {
    this.itemPreviewEl.innerHTML = `
      <div class="checkout-cart-summary-box">
        <div class="cart-items-header">
          <span class="cart-header-title">منتجات السلة (${order.items.length})</span>
          <a href="#cart" class="edit-cart-link" id="editCartLink">تعديل السلة</a>
        </div>
        <div class="checkout-cart-items-list">
          ${order.items.map(item => `
            <div class="checkout-mini-item">
              <img src="${item.product.primaryImage}" alt="${item.product.titleAr}" class="mini-thumb" />
              <div class="mini-item-details">
                <h5 class="mini-item-title">${item.product.titleAr}</h5>
                <p class="mini-item-options">الكمية: ${item.quantity} ${item.selectedOption ? `| ${item.selectedOption.name}` : ''}</p>
                <div class="mini-item-price">${(item.unitPrice * item.quantity).toLocaleString('fr-FR')} ${STORE_CONFIG.currency}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('editCartLink')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.close();
      document.dispatchEvent(new CustomEvent('open-cart'));
    });
  }

  updatePricingDisplay(order) {
    if (!order) return;

    let subtotal = 0;
    if (order.isCartCheckout) {
      subtotal = store.getCartTotal();
    } else {
      subtotal = order.unitPrice * order.quantity;
    }

    const shipping = order.deliveryFee;
    const total = subtotal + shipping;

    if (this.subtotalEl) {
      this.subtotalEl.textContent = `${subtotal.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`;
    }

    if (this.shippingEl) {
      if (shipping === 0) {
        this.shippingEl.innerHTML = `<span class="free-shipping-tag">مجاناً (توصيل مجاني)</span>`;
      } else {
        this.shippingEl.textContent = `${shipping.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`;
      }
    }

    if (this.totalEl) {
      this.totalEl.textContent = `${total.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`;
    }

    // Free shipping banner
    if (this.freeShippingNoticeEl) {
      if (subtotal >= STORE_CONFIG.freeShippingThreshold) {
        this.freeShippingNoticeEl.innerHTML = `
          <div class="free-shipping-badge active">
            <i class="fa-solid fa-gift"></i>
            <span>تهانينا! طلبيتك مؤهلة للشحن المجاني الفاخر إلى باب منزلك.</span>
          </div>
        `;
      } else {
        const remaining = STORE_CONFIG.freeShippingThreshold - subtotal;
        this.freeShippingNoticeEl.innerHTML = `
          <div class="free-shipping-progress-banner">
            <i class="fa-solid fa-truck-fast"></i>
            <span>أضف ما قيمته <strong>${remaining.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}</strong> للاستفادة من التوصيل المجاني!</span>
          </div>
        `;
      }
    }
  }

  validateForm() {
    this.clearValidationErrors();
    let isValid = true;

    const firstName = this.firstNameInput?.value.trim();
    const lastName = this.lastNameInput?.value.trim();
    const phone = this.phoneInput?.value.trim();
    const wilayaVal = this.wilayaSelect?.value;
    const address = this.addressInput?.value.trim();

    // First Name
    if (!firstName || firstName.length < 2) {
      this.showFieldError(this.firstNameInput, 'يرجى إدخال الاسم الأول بشكل صحيح');
      isValid = false;
    }

    // Last Name
    if (!lastName || lastName.length < 2) {
      this.showFieldError(this.lastNameInput, 'يرجى إدخال اللقب بشكل صحيح');
      isValid = false;
    }

    // Algerian Phone Number Validation (Supports 05, 06, 07, 021, 031, etc., with +213 or 0)
    const phoneRegex = /^(?:(?:\+|00)213(?:\(0\)|0)?|0)[2-9]\d{7,8}$/;
    const cleanPhone = phone ? phone.replace(/[\s\-\.\(\)]/g, '') : '';
    if (!phone || !phoneRegex.test(cleanPhone)) {
      this.showFieldError(this.phoneInput, 'يرجى إدخال رقم هاتف جزائري صالح (مثال: 0770123456 أو 0550123456)');
      isValid = false;
    }

    // Wilaya
    if (!wilayaVal) {
      this.showFieldError(this.wilayaSelect, 'يرجى اختيار ولاية التوصيل');
      isValid = false;
    }

    // Address
    if (!address || address.length < 5) {
      this.showFieldError(this.addressInput, 'يرجى كتابة عنوان البيت والحي بالتفصيل لضمان سرعة التوصيل');
      isValid = false;
    }

    return isValid;
  }

  showFieldError(inputEl, message) {
    if (!inputEl) return;
    inputEl.classList.add('input-error');
    const errEl = document.createElement('div');
    errEl.className = 'field-error-msg';
    errEl.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${message}`;
    inputEl.parentElement.appendChild(errEl);
  }

  clearValidationErrors() {
    this.formEl?.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
    this.formEl?.querySelectorAll('.field-error-msg').forEach(el => el.remove());
  }

  handleOrderSubmission() {
    if (!this.validateForm()) {
      // Scroll to the first error smoothly
      const firstErr = this.formEl?.querySelector('.input-error');
      if (firstErr) {
        firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstErr.focus();
      }
      return;
    }

    const order = store.currentOrder;
    if (!order) return;

    // Gather Customer Details
    const customer = {
      firstName: this.firstNameInput.value.trim(),
      lastName: this.lastNameInput.value.trim(),
      phone: this.phoneInput.value.trim(),
      wilayaId: parseInt(this.wilayaSelect.value, 10),
      address: this.addressInput.value.trim(),
      notes: this.notesInput?.value.trim() || ''
    };

    const selectedDeliveryType = document.querySelector('input[name="deliveryType"]:checked')?.value || 'home';
    const deliveryTypeArabic = selectedDeliveryType === 'home' ? 'توصيل إلى البيت (Home Delivery)' : 'توصيل إلى أقرب مركز توصيل (Stop Desk)';
    const wilayaObj = WILAYAS.find(w => w.id === customer.wilayaId) || WILAYAS[15];

    // Generate Unique Luxury Order Reference
    const orderRef = `ALV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    let subtotal = 0;
    if (order.isCartCheckout) {
      subtotal = store.getCartTotal();
    } else {
      subtotal = order.unitPrice * order.quantity;
    }
    const finalTotal = subtotal + order.deliveryFee;

    // Build the formatted WhatsApp message
    const waMessage = this.formatWhatsAppMessage({
      orderRef,
      order,
      customer,
      wilayaObj,
      deliveryTypeArabic,
      subtotal,
      finalTotal
    });

    // Generate direct WhatsApp link
    const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

    // Set button loading state
    this.confirmBtn.disabled = true;
    this.confirmBtn.innerHTML = `
      <span class="spinner-gold"></span>
      <span>جاري توجيهك إلى واتساب...</span>
    `;

    // Save order in history
    const completedOrderData = {
      orderRef,
      date: new Date().toISOString(),
      order,
      customer,
      wilaya: wilayaObj.nameAr,
      deliveryType: deliveryTypeArabic,
      total: finalTotal,
      waUrl
    };
    this.saveOrderHistory(completedOrderData);

    // If it was cart checkout, clear cart
    if (order.isCartCheckout) {
      store.clearCart();
    }

    setTimeout(() => {
      // Open WhatsApp in a new tab/window
      window.open(waUrl, '_blank');

      // Close the checkout drawer
      this.close();

      // Reset confirm button
      this.confirmBtn.disabled = false;
      this.confirmBtn.innerHTML = `
        <i class="fa-brands fa-whatsapp"></i>
        <span>تأكيد الطلبية عبر الواتساب</span>
      `;

      // Show Order Success Modal
      document.dispatchEvent(new CustomEvent('order-success', {
        detail: completedOrderData
      }));
    }, 600);
  }

  formatWhatsAppMessage({ orderRef, order, customer, wilayaObj, deliveryTypeArabic, subtotal, finalTotal }) {
    let lines = [];
    lines.push(`✨ *طلب جديد من متجر ALVORA HOUSE* ✨`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`🏷️ *رقم الطلبية:* ${orderRef}`);
    lines.push(`📅 *التاريخ:* ${new Date().toLocaleDateString('ar-DZ')}`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`🛍️ *تفاصيل المنتجات:*`);

    if (order.isCartCheckout) {
      order.items.forEach((item, idx) => {
        lines.push(`${idx + 1}. *${item.product.titleAr}*`);
        lines.push(`   • الرمز: ${item.product.sku}`);
        lines.push(`   • الكمية: ${item.quantity}`);
        if (item.selectedOption) lines.push(`   • الاختيار: ${item.selectedOption.name}`);
        if (item.selectedColor) lines.push(`   • اللون: ${item.selectedColor.name}`);
        lines.push(`   • السعر: ${(item.unitPrice * item.quantity).toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`);
      });
    } else {
      lines.push(`• *اسم المنتج:* ${order.product.titleAr}`);
      lines.push(`• *الرمز:* ${order.product.sku}`);
      lines.push(`• *الكمية:* ${order.quantity}`);
      if (order.selectedOption) lines.push(`• *التهيئة/المقاس:* ${order.selectedOption.name}`);
      if (order.selectedColor) lines.push(`• *اللون:* ${order.selectedColor.name}`);
      lines.push(`• *سعر الوحدة:* ${order.unitPrice.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`);
    }

    lines.push(`━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`💵 *الحساب المالي:*`);
    lines.push(`• ثمن المنتجات: ${subtotal.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`);
    lines.push(`• مصاريف التوصيل: ${order.deliveryFee === 0 ? 'مجاناً 🎁' : `${order.deliveryFee.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}`}`);
    lines.push(`• *المجموع الإجمالي الواجب دفعه:* *${finalTotal.toLocaleString('fr-FR')} ${STORE_CONFIG.currency}*`);
    lines.push(`• طريقة الدفع: الدفع عند الاستلام (COD) 🤝`);
    lines.push(`━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`👤 *معلومات الزبون والتوصيل:*`);
    lines.push(`• *الاسم الكامل:* ${customer.firstName} ${customer.lastName}`);
    lines.push(`• *رقم الهاتف:* ${customer.phone}`);
    lines.push(`• *الولاية:* ${wilayaObj.nameAr}`);
    lines.push(`• *العنوان والحي:* ${customer.address}`);
    lines.push(`• *طريقة التوصيل:* ${deliveryTypeArabic}`);
    if (customer.notes) {
      lines.push(`• *ملاحظات الزبون:* ${customer.notes}`);
    }
    lines.push(`━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`📍 *ALVORA House - الفخامة والأناقة في خدمتكم*`);
    lines.push(`يرجى تأكيد الشحن وتزويدنا بوقت التوصيل المناسب.`);

    return lines.join('\n');
  }

  saveOrderHistory(orderData) {
    try {
      if (typeof localStorage === 'undefined') return;
      const history = JSON.parse(localStorage.getItem('alvora_orders') || '[]');
      history.unshift(orderData);
      localStorage.setItem('alvora_orders', JSON.stringify(history.slice(0, 10)));
    } catch (e) {
      console.warn('Could not save order history', e);
    }
  }
}
