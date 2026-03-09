/*
 * ═══════════════════════════════════════════════════════════
 *   MAESTRO CLUB — about.js
 *   Highlights today's opening hours row dynamically
 * ═══════════════════════════════════════════════════════════
 */

(function () {
  /* 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat */
  var day = new Date().getDay();

  /* Map day → hours row id */
  var rowMap = {
    0: 'hours-sun',        /* Sunday */
    1: 'hours-mon-thu',    /* Monday */
    2: 'hours-mon-thu',
    3: 'hours-mon-thu',
    4: 'hours-mon-thu',
    5: 'hours-fri-sat',    /* Friday */
    6: 'hours-fri-sat'
  };

  var rowId = rowMap[day];
  var row   = document.getElementById(rowId);

  if (row) {
    row.classList.add('hours-card__row--today');
    var daySpan = row.querySelector('.hours-card__day');
    if (daySpan) {
      daySpan.innerHTML = '<span class="today-dot"></span>' + daySpan.innerHTML;
    }
  }
})();
