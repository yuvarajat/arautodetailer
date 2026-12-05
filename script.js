const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const headerInner = document.querySelector('.header-inner');
const mobileLayout = window.matchMedia('(max-width: 800px)');

function setMenuOpen(open) {
  navigation.hidden = mobileLayout.matches && !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

function syncMenuLayout() {
  menuButton.hidden = !mobileLayout.matches;
  setMenuOpen(false);
}

headerInner.classList.add('has-menu');
syncMenuLayout();
mobileLayout.addEventListener('change', syncMenuLayout);
menuButton.addEventListener('click', () => setMenuOpen(navigation.hidden));
navigation.addEventListener('click', (event) => {
  if (mobileLayout.matches && event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (mobileLayout.matches && !headerInner.contains(event.target)) setMenuOpen(false);
});

const form = document.querySelector('#quote-form');
const service = document.querySelector('#service');
const vehicle = document.querySelector('#vehicle');
const quoteText = document.querySelector('#quote-text');

form.hidden = false;

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => { service.value = link.dataset.service; });
});
vehicle.addEventListener('input', () => vehicle.setCustomValidity(''));
form.addEventListener('submit', (event) => {
  const model = vehicle.value.trim();
  if (!model) {
    event.preventDefault();
    vehicle.setCustomValidity('Enter your vehicle make and model.');
    vehicle.reportValidity();
    return;
  }

  const requestedService = service.value || 'Please recommend a service';
  quoteText.value = [
    'Hi AR Auto Detailer! I’d like to get a quote.',
    'Vehicle: ' + model,
    'Service: ' + requestedService,
    'Could you share pricing and availability?'
  ].join('\n');
});
