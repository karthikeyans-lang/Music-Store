import { products, filterProducts, formatPrice } from './catalog.js';

const grid = document.querySelector('#product-grid');
const search = document.querySelector('#search');
const emptyResults = document.querySelector('#empty-results');
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const dialog = document.querySelector('#booking-dialog');
const form = document.querySelector('#booking-form');
const bookingContent = document.querySelector('#booking-content');
const bookingSuccess = document.querySelector('#booking-success');
const selectedProductText = document.querySelector('#chosen-product');
const areaSelect = document.querySelector('#area-select');
const routeDestination = document.querySelector('#route-destination');
let activeCategory = 'All';
let currentProduct = products[0];

function instrumentArt(kind) {
  const art = {
    guitar: '<path d="M120 74 117 20l18-2 5 56m-13-36 24-3 3 22-25 2" fill="#dfc18d" stroke="#263c35" stroke-width="5"/><path d="M104 62c-19-8-37 5-36 25 1 11 7 18 17 23-21 7-32 20-32 39 0 25 18 43 42 43 13 0 22-5 31-16 9 11 19 16 32 16 24 0 41-18 41-43 0-19-11-32-31-39 9-5 15-12 16-23 1-20-17-33-36-25-10 4-16 11-22 20-6-9-12-16-22-20Z" fill="#c46a49" stroke="#263c35" stroke-width="6"/><circle cx="126" cy="139" r="14" fill="#f1dcaa" stroke="#263c35" stroke-width="5"/><path d="m125 24 3 114m4-114 2 114" stroke="#f7eed8" stroke-width="2"/>',
    acoustic: '<path d="M120 70 118 18h20l3 58m-17-35 25-2 2 20-26 2" fill="#d9b87f" stroke="#263c35" stroke-width="5"/><path d="M104 66c-18-8-36 4-35 24 1 11 7 18 17 23-21 7-32 20-32 39 0 25 18 43 42 43 13 0 22-5 31-16 9 11 19 16 32 16 24 0 41-18 41-43 0-19-11-32-31-39 9-5 15-12 16-23 1-20-17-32-36-24-9 4-17 11-22 20-6-9-13-16-22-20Z" fill="#c9925c" stroke="#263c35" stroke-width="6"/><circle cx="126" cy="139" r="15" fill="#f3e0b6" stroke="#263c35" stroke-width="5"/><path d="m125 23 3 116m4-116 2 116" stroke="#f7eed8" stroke-width="2"/>',
    keyboard: '<rect x="31" y="72" width="190" height="91" rx="9" fill="#374c44" stroke="#263c35" stroke-width="6"/><path d="M41 122h170" stroke="#263c35" stroke-width="3"/><g fill="#fff8e8" stroke="#263c35" stroke-width="2"><path d="M43 122h23v36H43zM66 122h23v36H66zM89 122h23v36H89zM112 122h23v36h-23zM135 122h23v36h-23zM158 122h23v36h-23zM181 122h23v36h-23z"/></g><g fill="#263c35"><rect x="59" y="120" width="12" height="23" rx="2"/><rect x="82" y="120" width="12" height="23" rx="2"/><rect x="128" y="120" width="12" height="23" rx="2"/><rect x="151" y="120" width="12" height="23" rx="2"/><rect x="174" y="120" width="12" height="23" rx="2"/></g><circle cx="50" cy="96" r="4" fill="#d8ef84"/><circle cx="66" cy="96" r="4" fill="#d8ef84"/><rect x="87" y="89" width="47" height="13" rx="3" fill="#253a33"/>',
    ukulele: '<path d="M117 77 116 29h17l4 56" fill="#d9b87f" stroke="#263c35" stroke-width="5"/><path d="M108 72c-16-7-30 4-29 19 0 8 5 14 12 18-17 6-25 17-25 31 0 21 15 36 35 36 11 0 18-4 25-13 7 9 15 13 26 13 20 0 35-15 35-36 0-14-9-25-26-31 8-4 12-10 13-18 1-15-14-26-29-19-8 3-14 9-19 16-5-7-11-13-18-16Z" fill="#bd824d" stroke="#263c35" stroke-width="6"/><circle cx="126" cy="131" r="11" fill="#f1dcaa" stroke="#263c35" stroke-width="4"/><path d="m124 29 3 103m4-103 2 103" stroke="#f7eed8" stroke-width="2"/>',
    drums: '<path d="M64 137h123l-13 43H78z" fill="#78668c" stroke="#263c35" stroke-width="5"/><ellipse cx="125" cy="137" rx="61" ry="18" fill="#9b88ae" stroke="#263c35" stroke-width="5"/><path d="m83 95 31 16 12-23 11 23 30-17m-97 47-16-34m109 34 15-36m-83-1 14-16 13 16m25 1 12-19 12 19" fill="none" stroke="#263c35" stroke-width="5" stroke-linecap="round"/><circle cx="63" cy="106" r="13" fill="#d9d0bb" stroke="#263c35" stroke-width="4"/><circle cx="187" cy="104" r="13" fill="#d9d0bb" stroke="#263c35" stroke-width="4"/><circle cx="129" cy="87" r="12" fill="#d9d0bb" stroke="#263c35" stroke-width="4"/>',
    violin: '<path d="M120 73 119 20h17l2 60" fill="#d7b67e" stroke="#263c35" stroke-width="5"/><path d="M111 70c-15-8-27 2-26 16 1 8 5 13 11 17-13 7-16 16-10 28 4 8 8 15 5 25-4 16 7 29 21 30 6 1 12-3 17-9 5 6 11 10 17 9 15-1 25-14 21-30-3-10 1-18 5-26 6-12 2-21-10-27 7-5 11-10 12-18 1-14-12-24-27-16-7 4-12 9-18 15-6-6-11-11-18-14Z" fill="#a5523c" stroke="#263c35" stroke-width="6"/><path d="m121 22 4 120m4-120 4 120" stroke="#f7eed8" stroke-width="2"/><path d="m92 107 12 5m57-5-12 5m-50 27 10-2m51 2-10-2" stroke="#263c35" stroke-width="4" stroke-linecap="round"/>'
  };
  return `<svg viewBox="0 0 250 210" aria-hidden="true"><ellipse cx="125" cy="177" rx="88" ry="10" fill="rgba(36,57,49,.12)"/>${art[kind]}</svg>`;
}

function renderProducts() {
  const visibleProducts = filterProducts(products, activeCategory, search.value);
  grid.replaceChildren();
  emptyResults.hidden = visibleProducts.length > 0;
  for (const product of visibleProducts) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `<div class="product-visual" style="--product-color:${product.color}"><span class="product-badge">${product.badge}</span><span class="product-number">0${products.indexOf(product) + 1} / 06</span>${instrumentArt(product.kind)}</div><div class="product-info"><div class="product-meta"><span>${product.detail}</span><span class="condition"><i></i>${product.condition}</span></div><div class="product-title-row"><h3>${product.name}</h3><span class="product-price">${formatPrice(product.price)}</span></div><p>${product.note}</p><button class="product-button" type="button" data-book="${product.id}">Try it at home <span aria-hidden="true">↗</span></button></div>`;
    grid.append(card);
  }
}

function openBooking(productId) {
  currentProduct = products.find((product) => product.id === productId) ?? products[0];
  selectedProductText.textContent = currentProduct.name;
  bookingContent.hidden = false;
  bookingSuccess.hidden = true;
  form.reset();
  routeDestination.textContent = areaSelect.value;
  dialog.showModal();
}

document.addEventListener('click', (event) => {
  const bookButton = event.target.closest('[data-book]');
  if (bookButton) openBooking(bookButton.dataset.book);
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
document.querySelector('#close-success').addEventListener('click', () => dialog.close());
filterButtons.forEach((button) => button.addEventListener('click', () => {
  activeCategory = button.dataset.category;
  filterButtons.forEach((item) => item.classList.toggle('is-active', item === button));
  renderProducts();
}));
search.addEventListener('input', renderProducts);
areaSelect.addEventListener('change', () => { routeDestination.textContent = areaSelect.value; });
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const details = new FormData(form);
  const booking = {
    productId: currentProduct.id,
    customerName: details.get('name').trim(),
    phone: details.get('phone').trim(),
    address: details.get('address').trim(),
    area: details.get('area'),
    paymentPreference: details.get('payment'),
    status: 'Trial requested',
    createdAt: new Date().toISOString()
  };
  const savedBookings = JSON.parse(localStorage.getItem('secondspin-bookings') ?? '[]');
  savedBookings.push({
    productId: booking.productId,
    area: booking.area,
    paymentPreference: booking.paymentPreference,
    status: booking.status,
    createdAt: booking.createdAt
  });
  localStorage.setItem('secondspin-bookings', JSON.stringify(savedBookings));
  document.querySelector('#success-message').textContent = `Thanks, ${booking.customerName}. We’ve noted your ${booking.area} trial request for the ${currentProduct.name}. Our team will confirm a delivery slot — no payment is due now.`;
  document.querySelector('#success-payment').textContent = booking.paymentPreference;
  bookingContent.hidden = true;
  bookingSuccess.hidden = false;
  document.querySelector('#close-success').focus();
});

renderProducts();
document.querySelector('#current-year').textContent = new Date().getFullYear();
