/**
 * 焙日手作蛋糕工作室 Sunlit Crumb Bakery
 * 主互動腳本與 GTM / GA4 dataLayer 事件追蹤
 */

(function () {
  'use strict';

  // 確保 dataLayer 已初始化，以便預留給 GTM 讀取並轉發至 GA4
  window.dataLayer = window.dataLayer || [];

  // 1. 手機版選單開關
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. 產品頁分類篩選 (products.html)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card[data-category]');

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetCategory = btn.getAttribute('data-filter');

        filterButtons.forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');

        productCards.forEach(function (card) {
          const cardCategory = card.getAttribute('data-category');
          if (targetCategory === 'all' || cardCategory === targetCategory) {
            card.classList.remove('is-hidden');
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  }

  // 3. 常見問題手風琴開合 (about.html)
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // 4. GA4 dataLayer 事件：whatsapp_click
  // 監聽所有 wa.me 連結點擊，推送至 dataLayer 供 GTM 觸發 GA4 事件
  document.addEventListener('click', function (event) {
    const waLink = event.target.closest('a[href*="wa.me"], [data-track="whatsapp"]');
    if (!waLink) return;

    window.dataLayer.push({
      event: 'whatsapp_click',
      event_category: 'engagement',
      button_location: waLink.getAttribute('data-location') || 'general',
      product_name: waLink.getAttribute('data-product') || '',
      link_url: waLink.getAttribute('href') || '',
      page_path: window.location.pathname
    });
  });

  // 5. GA4 dataLayer 事件：email_submit
  // 監聽電郵訂閱／查詢表單提交，推送至 dataLayer 供 GTM 觸發 GA4 事件
  const emailForms = document.querySelectorAll('.js-email-form');
  emailForms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const emailInput = form.querySelector('input[type="email"]');
      const feedbackEl = form.querySelector('.form-feedback');
      const emailValue = emailInput ? emailInput.value.trim() : '';

      if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        if (feedbackEl) {
          feedbackEl.textContent = '請輸入有效的電郵地址。';
          feedbackEl.classList.add('is-error');
        }
        return;
      }

      window.dataLayer.push({
        event: 'email_submit',
        event_category: 'lead',
        form_location: form.getAttribute('data-location') || 'newsletter',
        page_path: window.location.pathname
      });

      if (feedbackEl) {
        feedbackEl.classList.remove('is-error');
        feedbackEl.textContent = '多謝登記！我們會在推出限定口味或節日預訂前通知你。';
      }

      form.reset();
    });
  });
})();
