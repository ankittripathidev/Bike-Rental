const pickupDate = document.getElementById('pickupDate');
const returnDate = document.getElementById('returnDate');
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');
const toast = document.getElementById('toast');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
pickupDate.min = today;
returnDate.min = today;

pickupDate.addEventListener('change', () => {
  returnDate.min = pickupDate.value || today;
  if (returnDate.value && returnDate.value < pickupDate.value) returnDate.value = pickupDate.value;
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 3600);
}

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const pickup = pickupDate.value;
  const drop = returnDate.value;
  const location = document.getElementById('locationSelect').value;
  if (!pickup || !drop || !location) {
    formMessage.textContent = 'Please select pickup date, return date and location.';
    return;
  }
  if (drop < pickup) {
    formMessage.textContent = 'Return date cannot be earlier than pickup date.';
    return;
  }
  const days = Math.max(1, Math.round((new Date(`${drop}T00:00:00`) - new Date(`${pickup}T00:00:00`)) / 86400000) + 1);
  formMessage.textContent = `Request prepared: ${days} day(s), pickup in ${location}.`;
  showToast('Booking details are ready. Live availability needs a backend connection.');
});

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '✕' : '☰';
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
