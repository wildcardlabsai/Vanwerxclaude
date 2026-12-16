(function () {
  'use strict';

  var PRODUCTS = [
    { id: 'speaker-pods', name: 'Rear Speaker Pods (6.5")', price: 49.99, rating: 5, reviews: 42, img: 'assets/img/speaker-pods.jpg' },
    { id: 'phone-holder', name: 'Dashboard Phone Holder', price: 14.99, rating: 5, reviews: 36, img: 'assets/img/phone-holder.jpg' },
    { id: 'vent-grille', name: 'Dashboard Air Vent Grille', price: 9.99, rating: 5, reviews: 28, img: 'assets/img/vent-grille.jpg' },
    { id: 'headrest-adapter', name: 'Headrest Adapter (Pair)', price: 19.99, rating: 5, reviews: 18, img: 'assets/img/headrest-adapter.jpg' },
    { id: 'magsafe-mount', name: 'MagSafe Dashboard Mount', price: 16.99, rating: 5, reviews: 31, img: 'assets/img/magsafe-mount.jpg' }
  ];

  var gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

  function stars(n) {
    var s = '';
    for (var i = 0; i < 5; i++) {
      s += '<svg class="' + (i < n ? 'on' : 'off') + '"><use href="#i-star-fill"/></svg>';
    }
    return s;
  }

  // Render product cards
  var grid = document.getElementById('products');
  if (grid) {
    grid.innerHTML = PRODUCTS.map(function (p) {
      return '' +
        '<article class="product">' +
          '<a href="#" class="product__img"><img src="' + p.img + '" alt="' + p.name + '" loading="lazy"></a>' +
          '<div class="product__body">' +
            '<h3 class="product__name"><a href="#">' + p.name + '</a></h3>' +
            '<div class="product__rating" aria-label="' + p.rating + ' out of 5 stars, ' + p.reviews + ' reviews">' +
              stars(p.rating) + '<span>(' + p.reviews + ')</span></div>' +
            '<p class="product__price">' + gbp.format(p.price) + '</p>' +
            '<button class="btn btn--red btn--block add-to-cart" data-id="' + p.id + '">' +
              '<svg><use href="#i-cart-fill"/></svg>Add to Basket</button>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  // Review stars
  document.querySelectorAll('.review .stars').forEach(function (el) { el.innerHTML = stars(5); });

  // Basket (persisted in localStorage)
  var KEY = 'vanwerx-basket';
  var basket;
  try { basket = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { basket = {}; }
  var countEl = document.getElementById('cartCount');

  function renderCount() {
    var total = Object.keys(basket).reduce(function (sum, k) { return sum + basket[k]; }, 0);
    countEl.textContent = total;
  }
  renderCount();

  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2600);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.add-to-cart');
    if (!btn) return;
    var id = btn.getAttribute('data-id');
    basket[id] = (basket[id] || 0) + 1;
    try { localStorage.setItem(KEY, JSON.stringify(basket)); } catch (err) { /* storage unavailable */ }
    renderCount();
    countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump');
    var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
    showToast((p ? p.name : 'Item') + ' added to your basket');
  });

  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', open);
  });

  // Dropdowns (click for touch / keyboard; hover handled in CSS on desktop)
  document.querySelectorAll('.drop-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var li = b.parentElement;
      var open = !li.classList.contains('is-open');
      document.querySelectorAll('.has-drop.is-open').forEach(function (o) {
        o.classList.remove('is-open');
        o.querySelector('.drop-btn').setAttribute('aria-expanded', 'false');
      });
      li.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.has-drop')) {
      document.querySelectorAll('.has-drop.is-open').forEach(function (o) {
        o.classList.remove('is-open');
        o.querySelector('.drop-btn').setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Header shadow on scroll
  var header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  }, { passive: true });

  // Newsletter forms
  document.querySelectorAll('.subscribe').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input');
      var msg = form.nextElementSibling;
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      msg.textContent = ok ? 'Thanks! You\u2019re on the list.' : 'Please enter a valid email address.';
      msg.classList.toggle('is-error', !ok);
      if (ok) input.value = '';
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
