// ============================================================
// MOBILE SUB-MENU — Renad Academy
// openSubMenu / closeSubMenu for offcanvas nested navigation
// ============================================================

function openSubMenu(id) {
  const submenu = document.getElementById(id);
  if (!submenu) return;
  submenu.classList.add('is-open');
  const header = document.querySelector('#menu-main .offcanvas-header');
  if (header) header.style.display = 'none';
}

function closeSubMenu() {
  document.querySelectorAll('.submenu-canvas.is-open')
    .forEach(el => el.classList.remove('is-open'));
  const header = document.querySelector('#menu-main .offcanvas-header');
  if (header) header.style.display = '';
}

// Close all sub-menus when the offcanvas itself closes
document.addEventListener('hidden.bs.offcanvas', () => closeSubMenu());
