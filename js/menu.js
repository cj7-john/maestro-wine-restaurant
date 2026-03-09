/*
 * ═══════════════════════════════════════════════════════════
 *   MAESTRO CLUB — menu.js
 *   Tab switching logic for the Menu page
 * ═══════════════════════════════════════════════════════════
 */

function switchTab(btn, panelId) {
  /* Deactivate all tabs and panels */
  document.querySelectorAll('.tab-btn').forEach(function (b) {
    b.classList.remove('active');
  });
  document.querySelectorAll('.tab-panel').forEach(function (p) {
    p.classList.remove('active');
  });

  /* Activate selected */
  btn.classList.add('active');
  var panel = document.getElementById(panelId);
  if (panel) panel.classList.add('active');
}
