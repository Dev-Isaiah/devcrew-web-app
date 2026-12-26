/* Optional. Only Tabs and Menu need it: arrow keys for tabs, and closing a menu
   with Escape or a click outside. Everything else works without a script. */
(function () {
  function selectTab(tab) {
    tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]').forEach(function (other) {
      var isSelected = other === tab;
      var panel = document.getElementById(other.getAttribute('aria-controls'));
      other.setAttribute('aria-selected', isSelected);
      other.tabIndex = isSelected ? 0 : -1;
      if (panel) panel.hidden = !isSelected;
    });
    tab.focus();
  }

  function closeMenus(except) {
    document.querySelectorAll('.dc-menu[open]').forEach(function (menu) {
      if (menu !== except) menu.open = false;
    });
  }

  document.addEventListener('click', function (event) {
    var tab = event.target.closest('.dc-tab[role="tab"]');
    if (tab) selectTab(tab);
    closeMenus(event.target.closest('.dc-menu__item') ? null : event.target.closest('.dc-menu'));
  });

  document.addEventListener('keydown', function (event) {
    var openMenu = event.target.closest('.dc-menu[open]');
    if (event.key === 'Escape' && openMenu) {
      openMenu.open = false;
      openMenu.querySelector('summary').focus();
    }
    var tab = event.target.closest('.dc-tab[role="tab"]');
    var step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!tab || !step) return;
    var tabs = Array.from(tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]'));
    event.preventDefault();
    selectTab(tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length]);
  });

  window.DevCrew = { selectTab: selectTab, closeMenus: closeMenus };
})();
