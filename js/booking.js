/*
 * ═══════════════════════════════════════════════════════════
 *   MAESTRO CLUB — booking.js
 *   Reservation form validation and submission logic
 * ═══════════════════════════════════════════════════════════
 */

function submitBooking() {
  var name     = document.getElementById('f-name').value.trim();
  var phone    = document.getElementById('f-phone').value.trim();
  var date     = document.getElementById('f-date').value;
  var time     = document.getElementById('f-time').value;
  var guests   = document.getElementById('f-guests').value;
  var location = document.getElementById('f-location').value;

  /* Validation */
  if (!name || !phone || !date || !time || !guests || !location) {
    showToast('Please fill in all required fields.', true);
    return;
  }

  /* Clear form */
  document.getElementById('f-name').value     = '';
  document.getElementById('f-phone').value    = '';
  document.getElementById('f-date').value     = '';
  document.getElementById('f-time').value     = '';
  document.getElementById('f-requests').value = '';
  document.getElementById('f-guests').selectedIndex   = 0;
  document.getElementById('f-location').selectedIndex = 0;

  /* Success feedback */
  showToast('&#10022; Reservation confirmed! We look forward to welcoming you.');

  var banner = document.getElementById('confirm-banner');
  if (banner) {
    banner.classList.add('visible');
    setTimeout(function () { banner.classList.remove('visible'); }, 5000);
  }
}
