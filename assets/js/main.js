/* NandX Blue Dashboard â€” Core UI Interactions */

document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  initSubmenus();
  initDropdowns();
  initCustomSelects();
  initSearchSelects();
  initMultiSelects();
  initDatePickers();
  initToastTriggers();
  initTableFilters();
  initTabs();
  initModals();
  initDemoForms();
  initPasswordToggles();
  initDropzones();
  initAccordions();
  initDrawers();
  initCopyButtons();
  initRangeSliders();
  initTagInputs();
  initStarRatings();
  initFullCalendar();
  initPricingToggle();
  initChatComposer();
});

function initSubmenus() {
  const toggles = document.querySelectorAll('[data-submenu-toggle]');
  if (!toggles.length) return;

  const sidebar = document.querySelector('[data-sidebar]');
  const submenuLinks = sidebar ? sidebar.querySelectorAll('.nav-submenu a.nav-link') : [];
  const topLinks = sidebar ? sidebar.querySelectorAll('.sidebar-nav > div > .nav-list > li > a.nav-link') : [];

  const highlightAncestors = (el) => {
    let parentMenu = el.closest('.nav-submenu');
    while (parentMenu) {
      parentMenu.classList.add('open');
      const parentToggle = document.querySelector(`[data-submenu-toggle][aria-controls="${parentMenu.id}"]`);
      if (parentToggle) {
        parentToggle.setAttribute('aria-expanded', 'true');
        parentToggle.classList.add('active');
        parentMenu = parentToggle.closest('.nav-submenu');
      } else {
        parentMenu = null;
      }
    }
  };

  // Clear saved submenu selection when clicking a top-level menu link
  topLinks.forEach((link) => {
    link.addEventListener('click', () => {
      try {
        sessionStorage.removeItem('nandx_active_submenu');
      } catch (_) {}
    });
  });

  // Save clicked submenu/submenu-l2 item so parent chain stays highlighted after navigation
  submenuLinks.forEach((link, idx) => {
    link.addEventListener('click', () => {
      try {
        sessionStorage.setItem('nandx_active_submenu', JSON.stringify({
          href: link.getAttribute('href'),
          text: link.textContent.trim(),
          idx
        }));
      } catch (_) {}

      sidebar.querySelectorAll('.nav-link.active').forEach((el) => el.classList.remove('active'));
      link.classList.add('active');
      highlightAncestors(link);
    });
  });

  // Restore active state on page load if navigated via submenu/submenu-l2
  try {
    const raw = sessionStorage.getItem('nandx_active_submenu');
    if (raw && sidebar) {
      const saved = JSON.parse(raw);
      const currentFile = window.location.pathname.split('/').pop() || 'index.html';
      if (saved && saved.href === currentFile) {
        const match = Array.from(submenuLinks).find(
          (l) => l.getAttribute('href') === saved.href && l.textContent.trim() === saved.text
        );
        if (match) {
          sidebar.querySelectorAll('.nav-link.active').forEach((el) => {
            el.classList.remove('active');
            el.removeAttribute('aria-current');
          });
          match.classList.add('active');
          match.setAttribute('aria-current', 'page');
          highlightAncestors(match);
        }
      } else {
        sessionStorage.removeItem('nandx_active_submenu');
      }
    }
  } catch (_) {}

  toggles.forEach((btn) => {
    const targetId = btn.getAttribute('aria-controls');
    const menu = targetId ? document.getElementById(targetId) : btn.nextElementSibling;
    if (!menu) return;

    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      menu.classList.toggle('open', !isExpanded);
    });
  });
}

function initSidebar() {
  const sidebar = document.querySelector('[data-sidebar]');
  const backdrop = document.querySelector('[data-sidebar-backdrop]');
  const openBtn = document.querySelector('[data-sidebar-open]');
  const closeBtn = document.querySelector('[data-sidebar-close]');

  if (!sidebar || !backdrop) return;

  const setOpen = (isOpen) => {
    sidebar.classList.toggle('open', isOpen);
    backdrop.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (openBtn) openBtn.setAttribute('aria-expanded', String(isOpen));
  };

  if (openBtn) {
    openBtn.addEventListener('click', () => setOpen(true));
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => setOpen(false));
  }

  backdrop.addEventListener('click', () => setOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
      setOpen(false);
    }
  });
}

function initDropdowns() {
  const dropdowns = document.querySelectorAll('[data-dropdown]');
  if (!dropdowns.length) return;

  const closeAll = (except = null) => {
    dropdowns.forEach((dropdown) => {
      if (dropdown === except) return;
      const menu = dropdown.querySelector('.dropdown-menu');
      const toggle = dropdown.querySelector('[data-dropdown-toggle]');
      if (menu) menu.classList.remove('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  };

  dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector('[data-dropdown-toggle]');
    const menu = dropdown.querySelector('.dropdown-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !menu.classList.contains('open');
      closeAll(dropdown);
      menu.classList.toggle('open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

function initCustomSelects() {
  const selects = document.querySelectorAll('[data-custom-select]');
  if (!selects.length) return;

  const closeAll = (except = null) => {
    selects.forEach((select) => {
      if (select === except) return;
      select.classList.remove('open');
      const trigger = select.querySelector('.custom-select-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  };

  selects.forEach((select) => {
    const trigger = select.querySelector('.custom-select-trigger');
    const valueEl = select.querySelector('.custom-select-value');
    const hiddenInput = select.querySelector('input[type="hidden"]');
    const options = select.querySelectorAll('.custom-select-option');
    if (!trigger || !valueEl) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !select.classList.contains('open');
      closeAll(select);
      select.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });

    options.forEach((option) => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = option.getAttribute('data-value') || '';
        const label = option.querySelector('span')?.textContent?.trim() || option.textContent.trim();

        options.forEach((opt) => {
          opt.classList.remove('selected');
          opt.setAttribute('aria-selected', 'false');
        });
        option.classList.add('selected');
        option.setAttribute('aria-selected', 'true');

        valueEl.textContent = label;
        valueEl.classList.remove('is-placeholder');
        if (hiddenInput) {
          hiddenInput.value = val;
          hiddenInput.dispatchEvent(new Event('change', { bubbles: true }));
        }

        select.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      });
    });
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

function initDatePickers() {
  const pickers = document.querySelectorAll('[data-date-picker]');
  if (!pickers.length) return;

  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const weekdays = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  const formatISO = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const formatLabel = (date) => `${date.getDate()} ${shortMonths[date.getMonth()]} ${date.getFullYear()}`;

  const closeAll = (except = null) => {
    pickers.forEach((picker) => {
      if (picker === except) return;
      picker.classList.remove('open');
      const trigger = picker.querySelector('.date-picker-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  };

  pickers.forEach((picker) => {
    const trigger = picker.querySelector('.date-picker-trigger');
    const valueEl = picker.querySelector('.date-picker-value');
    const hiddenInput = picker.querySelector('input[type="hidden"]');
    const popover = picker.querySelector('.date-picker-popover');
    if (!trigger || !valueEl || !popover) return;

    const today = new Date();
    let selectedDate = null;
    if (hiddenInput && hiddenInput.value) {
      const parsed = new Date(`${hiddenInput.value}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) selectedDate = parsed;
    }

    let viewYear = (selectedDate || today).getFullYear();
    let viewMonth = (selectedDate || today).getMonth();

    const applyDate = (date) => {
      selectedDate = date;
      if (date) {
        valueEl.textContent = formatLabel(date);
        valueEl.classList.remove('is-placeholder');
        if (hiddenInput) hiddenInput.value = formatISO(date);
      } else {
        valueEl.textContent = trigger.getAttribute('data-placeholder') || 'Pilih tanggal...';
        valueEl.classList.add('is-placeholder');
        if (hiddenInput) hiddenInput.value = '';
      }
      picker.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
      render();
    };

    const render = () => {
      const firstDay = new Date(viewYear, viewMonth, 1).getDay();
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

      let daysHtml = '';

      // Previous month trailing days
      for (let i = firstDay - 1; i >= 0; i -= 1) {
        const day = prevMonthDays - i;
        daysHtml += `<button type="button" class="calendar-day is-outside" data-offset="-1" data-day="${day}">${day}</button>`;
      }

      // Current month days
      for (let day = 1; day <= daysInMonth; day += 1) {
        const isToday =
          day === today.getDate() &&
          viewMonth === today.getMonth() &&
          viewYear === today.getFullYear();
        const isSelected =
          selectedDate &&
          day === selectedDate.getDate() &&
          viewMonth === selectedDate.getMonth() &&
          viewYear === selectedDate.getFullYear();

        const classes = ['calendar-day'];
        if (isToday) classes.push('is-today');
        if (isSelected) classes.push('is-selected');
        daysHtml += `<button type="button" class="${classes.join(' ')}" data-offset="0" data-day="${day}">${day}</button>`;
      }

      // Next month leading days to fill complete rows
      const totalCells = firstDay + daysInMonth;
      const remainder = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
      for (let day = 1; day <= remainder; day += 1) {
        daysHtml += `<button type="button" class="calendar-day is-outside" data-offset="1" data-day="${day}">${day}</button>`;
      }

      popover.innerHTML = `
        <div class="calendar-header">
          <button type="button" class="calendar-nav-btn" data-cal-nav="prev" aria-label="Bulan sebelumnya">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          <span class="calendar-title">${months[viewMonth]} ${viewYear}</span>
          <button type="button" class="calendar-nav-btn" data-cal-nav="next" aria-label="Bulan berikutnya">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
        <div class="calendar-weekdays">
          ${weekdays.map((d) => `<span class="calendar-weekday">${d}</span>`).join('')}
        </div>
        <div class="calendar-grid">${daysHtml}</div>
        <div class="calendar-footer">
          <button type="button" class="btn btn-ghost btn-sm" data-cal-action="clear">Hapus</button>
          <button type="button" class="btn btn-primary btn-sm" data-cal-action="today">Hari Ini</button>
        </div>
      `;

      popover.querySelector('[data-cal-nav="prev"]').addEventListener('click', (e) => {
        e.stopPropagation();
        viewMonth -= 1;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear -= 1;
        }
        render();
      });

      popover.querySelector('[data-cal-nav="next"]').addEventListener('click', (e) => {
        e.stopPropagation();
        viewMonth += 1;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear += 1;
        }
        render();
      });

      popover.querySelectorAll('.calendar-day').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const offset = Number(btn.getAttribute('data-offset'));
          const day = Number(btn.getAttribute('data-day'));
          const picked = new Date(viewYear, viewMonth + offset, day);
          viewYear = picked.getFullYear();
          viewMonth = picked.getMonth();
          applyDate(picked);
        });
      });

      popover.querySelector('[data-cal-action="today"]').addEventListener('click', (e) => {
        e.stopPropagation();
        viewYear = today.getFullYear();
        viewMonth = today.getMonth();
        applyDate(new Date(today.getFullYear(), today.getMonth(), today.getDate()));
      });

      popover.querySelector('[data-cal-action="clear"]').addEventListener('click', (e) => {
        e.stopPropagation();
        applyDate(null);
      });
    };

    if (selectedDate) {
      valueEl.textContent = formatLabel(selectedDate);
      valueEl.classList.remove('is-placeholder');
    }

    render();

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !picker.classList.contains('open');
      closeAll(picker);
      picker.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });

    popover.addEventListener('click', (e) => e.stopPropagation());
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

function initSearchSelects() {
  const selects = document.querySelectorAll('[data-search-select]');
  if (!selects.length) return;

  const closeAll = (except = null) => {
    selects.forEach((select) => {
      if (select === except) return;
      select.classList.remove('open');
      const trigger = select.querySelector('.custom-select-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  };

  selects.forEach((select) => {
    const trigger = select.querySelector('.custom-select-trigger');
    const valueEl = select.querySelector('.custom-select-value');
    const hiddenInput = select.querySelector('input[type="hidden"]');
    const searchInput = select.querySelector('.select-search-input');
    const options = select.querySelectorAll('.custom-select-option');
    const emptyEl = select.querySelector('.select-empty');
    if (!trigger || !valueEl) return;

    const filterOptions = (q) => {
      const query = q.trim().toLowerCase();
      let visible = 0;
      options.forEach((opt) => {
        const match = opt.textContent.toLowerCase().includes(query);
        opt.parentElement.style.display = match ? '' : 'none';
        if (match) visible += 1;
      });
      if (emptyEl) emptyEl.classList.toggle('show', visible === 0);
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !select.classList.contains('open');
      closeAll(select);
      select.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
      if (willOpen && searchInput) {
        searchInput.value = '';
        filterOptions('');
        window.setTimeout(() => searchInput.focus(), 20);
      }
    });

    if (searchInput) {
      searchInput.addEventListener('click', (e) => e.stopPropagation());
      searchInput.addEventListener('input', () => filterOptions(searchInput.value));
    }

    options.forEach((option) => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = option.getAttribute('data-value') || '';
        const label = option.querySelector('span')?.textContent?.trim() || option.textContent.trim();

        options.forEach((opt) => {
          opt.classList.remove('selected');
          opt.setAttribute('aria-selected', 'false');
        });
        option.classList.add('selected');
        option.setAttribute('aria-selected', 'true');

        valueEl.textContent = label;
        valueEl.classList.remove('is-placeholder');
        if (hiddenInput) {
          hiddenInput.value = val;
          hiddenInput.dispatchEvent(new Event('change', { bubbles: true }));
        }

        select.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      });
    });
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

function initMultiSelects() {
  const selects = document.querySelectorAll('[data-multi-select]');
  if (!selects.length) return;

  const closeAll = (except = null) => {
    selects.forEach((select) => {
      if (select === except) return;
      select.classList.remove('open');
      const trigger = select.querySelector('.custom-select-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  };

  selects.forEach((select) => {
    const trigger = select.querySelector('.custom-select-trigger');
    const chipsContainer = select.querySelector('.multi-select-chips');
    const hiddenInput = select.querySelector('input[type="hidden"]');
    const searchInput = select.querySelector('.select-search-input');
    const options = select.querySelectorAll('.custom-select-option');
    const emptyEl = select.querySelector('.select-empty');
    const placeholder = select.getAttribute('data-placeholder') || 'Pilih satu atau lebih...';
    if (!trigger || !chipsContainer) return;

    const selected = new Map();

    const filterOptions = (q) => {
      const query = q.trim().toLowerCase();
      let visible = 0;
      options.forEach((opt) => {
        const match = opt.textContent.toLowerCase().includes(query);
        opt.parentElement.style.display = match ? '' : 'none';
        if (match) visible += 1;
      });
      if (emptyEl) emptyEl.classList.toggle('show', visible === 0);
    };

    const syncUI = () => {
      chipsContainer.innerHTML = '';
      if (selected.size === 0) {
        const span = document.createElement('span');
        span.className = 'custom-select-value is-placeholder';
        span.textContent = placeholder;
        chipsContainer.appendChild(span);
      } else {
        selected.forEach((label, val) => {
          const chip = document.createElement('span');
          chip.className = 'select-chip';
          chip.textContent = label;

          const removeBtn = document.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'select-chip-remove';
          removeBtn.setAttribute('aria-label', `Hapus ${label}`);
          removeBtn.innerHTML = '&times;';
          removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            selected.delete(val);
            const targetOpt = Array.from(options).find((o) => o.getAttribute('data-value') === val);
            if (targetOpt) {
              targetOpt.classList.remove('selected');
              targetOpt.setAttribute('aria-selected', 'false');
            }
            syncUI();
          });

          chip.appendChild(removeBtn);
          chipsContainer.appendChild(chip);
        });
      }
      if (hiddenInput) {
        hiddenInput.value = Array.from(selected.keys()).join(',');
      }
    };

    // Pre-populate any initially selected options
    options.forEach((opt) => {
      if (opt.classList.contains('selected')) {
        const val = opt.getAttribute('data-value') || '';
        const label = opt.querySelector('.option-text')?.textContent?.trim() || opt.textContent.trim();
        selected.set(val, label);
      }
    });
    syncUI();

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !select.classList.contains('open');
      closeAll(select);
      select.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
      if (willOpen && searchInput) {
        searchInput.value = '';
        filterOptions('');
        window.setTimeout(() => searchInput.focus(), 20);
      }
    });

    if (searchInput) {
      searchInput.addEventListener('click', (e) => e.stopPropagation());
      searchInput.addEventListener('input', () => filterOptions(searchInput.value));
    }

    options.forEach((option) => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        const val = option.getAttribute('data-value') || '';
        const label = option.querySelector('.option-text')?.textContent?.trim() || option.textContent.trim();
        const isSelected = selected.has(val);

        if (isSelected) {
          selected.delete(val);
          option.classList.remove('selected');
          option.setAttribute('aria-selected', 'false');
        } else {
          selected.set(val, label);
          option.classList.add('selected');
          option.setAttribute('aria-selected', 'true');
        }
        syncUI();
      });
    });
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

function initToastTriggers() {
  const triggers = document.querySelectorAll('[data-toast]');
  if (!triggers.length) return;

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const message = btn.getAttribute('data-toast');
      if (message) showToast(message);
    });
  });
}

function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span></span>`;
  toast.querySelector('span:last-child').textContent = message;

  container.appendChild(toast);

  window.setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
    window.setTimeout(() => toast.remove(), 200);
  }, 2800);
}

function initTableFilters() {
  const inputs = document.querySelectorAll('[data-table-search]');
  const statusFilters = document.querySelectorAll('[data-table-filter]');
  const tables = document.querySelectorAll('[data-searchable-table]');
  if (!tables.length) return;

  const applyFilters = () => {
    const query = inputs.length ? inputs[0].value.trim().toLowerCase() : '';
    const status = statusFilters.length ? statusFilters[0].value.trim().toLowerCase() : '';

    tables.forEach((table) => {
      const rows = Array.from(table.querySelectorAll('tbody tr'));
      rows.forEach((row) => {
        const text = row.textContent.toLowerCase();
        const rowStatus = (row.getAttribute('data-status') || '').toLowerCase();
        const matchesQuery = !query || text.includes(query);
        const matchesStatus = !status || rowStatus === status;
        row.style.display = matchesQuery && matchesStatus ? '' : 'none';
      });
    });
  };

  inputs.forEach((input) => input.addEventListener('input', applyFilters));
  statusFilters.forEach((select) => select.addEventListener('change', applyFilters));
}

function initTabs() {
  const tabGroups = document.querySelectorAll('[data-tabs]');
  if (!tabGroups.length) return;

  tabGroups.forEach((group) => {
    const buttons = group.querySelectorAll('[data-tab-target]');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab-target');
        const scope = group.closest('[data-tab-scope]') || document;

        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        scope.querySelectorAll('.tab-panel').forEach((panel) => {
          panel.classList.toggle('active', panel.id === targetId);
        });
      });
    });
  });
}

function initModals() {
  const openButtons = document.querySelectorAll('[data-modal-open]');
  const closeButtons = document.querySelectorAll('[data-modal-close]');
  const backdrops = document.querySelectorAll('.modal-backdrop');

  const closeModal = (backdrop) => {
    if (!backdrop) return;
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-modal-open');
      const modal = document.getElementById(id);
      if (!modal) return;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  closeButtons.forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.closest('.modal-backdrop')));
  });

  backdrops.forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      backdrops.forEach((b) => {
        if (b.classList.contains('open')) closeModal(b);
      });
    }
  });
}

function initDemoForms() {
  const forms = document.querySelectorAll('[data-demo-form]');
  if (!forms.length) return;

  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = form.getAttribute('data-demo-message') || 'Perubahan berhasil disimpan.';
      const modal = form.closest('.modal-backdrop');
      if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
      showToast(message);
    });
  });
}

function initPasswordToggles() {
  const toggles = document.querySelectorAll('[data-password-toggle]');
  if (!toggles.length) return;

  toggles.forEach((btn) => {
    const wrap = btn.closest('.input-password-wrap');
    const input = wrap ? wrap.querySelector('input') : null;
    if (!input) return;

    btn.addEventListener('click', () => {
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.setAttribute('aria-label', isHidden ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
      btn.setAttribute('aria-pressed', String(isHidden));
    });
  });
}

function initDropzones() {
  const zones = document.querySelectorAll('[data-dropzone]');
  if (!zones.length) return;

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  zones.forEach((zone) => {
    const input = zone.querySelector('input[type="file"]');
    const list = zone.parentElement.querySelector('[data-file-list]');
    if (!input) return;

    let files = [];

    const renderFiles = () => {
      if (!list) return;
      list.innerHTML = '';
      files.forEach((file, index) => {
        const li = document.createElement('li');
        li.className = 'file-item';
        li.innerHTML = `
          <div class="file-item-meta">
            <span class="file-item-name"></span>
            <span class="file-item-size"></span>
          </div>
          <button type="button" class="btn-icon-sm" aria-label="Hapus file">&times;</button>
        `;
        li.querySelector('.file-item-name').textContent = file.name;
        li.querySelector('.file-item-size').textContent = formatSize(file.size);
        li.querySelector('button').addEventListener('click', () => {
          files.splice(index, 1);
          renderFiles();
        });
        list.appendChild(li);
      });
    };

    const addFiles = (newFiles) => {
      Array.from(newFiles).forEach((f) => files.push(f));
      renderFiles();
      if (newFiles.length) showToast(`${newFiles.length} file ditambahkan.`);
    };

    zone.addEventListener('click', () => input.click());
    zone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        input.click();
      }
    });

    input.addEventListener('change', () => {
      addFiles(input.files);
      input.value = '';
    });

    ['dragenter', 'dragover'].forEach((evt) => {
      zone.addEventListener(evt, (e) => {
        e.preventDefault();
        zone.classList.add('is-dragover');
      });
    });

    ['dragleave', 'drop'].forEach((evt) => {
      zone.addEventListener(evt, (e) => {
        e.preventDefault();
        zone.classList.remove('is-dragover');
      });
    });

    zone.addEventListener('drop', (e) => {
      if (e.dataTransfer && e.dataTransfer.files) {
        addFiles(e.dataTransfer.files);
      }
    });
  });
}

function initAccordions() {
  const accordions = document.querySelectorAll('[data-accordion]');
  if (!accordions.length) return;

  accordions.forEach((accordion) => {
    const triggers = accordion.querySelectorAll('.accordion-trigger');
    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
        if (!panel) return;

        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isOpen));
        panel.classList.toggle('open', !isOpen);
      });
    });
  });
}

function initDrawers() {
  const openBtns = document.querySelectorAll('[data-drawer-open]');
  const closeBtns = document.querySelectorAll('[data-drawer-close]');
  const backdrops = document.querySelectorAll('[data-drawer-backdrop]');

  const closeAll = () => {
    document.querySelectorAll('.drawer.open').forEach((d) => d.classList.remove('open'));
    backdrops.forEach((b) => b.classList.remove('open'));
    document.body.style.overflow = '';
  };

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-drawer-open');
      const drawer = document.getElementById(id);
      if (!drawer) return;
      drawer.classList.add('open');
      const backdrop = document.querySelector(`[data-drawer-backdrop="${id}"]`);
      if (backdrop) backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtns.forEach((btn) => btn.addEventListener('click', closeAll));
  backdrops.forEach((b) => b.addEventListener('click', closeAll));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.querySelector('.drawer.open')) closeAll();
  });
}

function initCopyButtons() {
  const buttons = document.querySelectorAll('[data-copy-target]');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-copy-target');
      const input = document.getElementById(targetId);
      if (!input) return;

      const text = input.value || input.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        showToast('Teks berhasil disalin ke clipboard.');
      } catch (_) {
        input.select();
        document.execCommand('copy');
        showToast('Teks berhasil disalin ke clipboard.');
      }
    });
  });
}

function initRangeSliders() {
  const sliders = document.querySelectorAll('[data-range-slider]');
  if (!sliders.length) return;

  sliders.forEach((slider) => {
    const outputId = slider.getAttribute('data-range-output');
    const suffix = slider.getAttribute('data-range-suffix') || '';
    const output = outputId ? document.getElementById(outputId) : null;
    if (!output) return;

    const update = () => {
      output.textContent = `${slider.value}${suffix}`;
    };
    slider.addEventListener('input', update);
    update();
  });
}

function initTagInputs() {
  const boxes = document.querySelectorAll('[data-tag-input]');
  if (!boxes.length) return;

  boxes.forEach((box) => {
    const field = box.querySelector('.tag-input-field');
    const hidden = box.querySelector('input[type="hidden"]');
    if (!field) return;

    const syncHidden = () => {
      if (!hidden) return;
      const values = Array.from(box.querySelectorAll('.select-chip')).map((chip) =>
        chip.getAttribute('data-tag-value')
      );
      hidden.value = values.join(',');
    };

    const createChip = (label) => {
      const clean = label.trim();
      if (!clean) return;

      const chip = document.createElement('span');
      chip.className = 'select-chip';
      chip.setAttribute('data-tag-value', clean);
      chip.textContent = clean;

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'select-chip-remove';
      remove.setAttribute('aria-label', `Hapus ${clean}`);
      remove.innerHTML = '&times;';
      remove.addEventListener('click', () => {
        chip.remove();
        syncHidden();
      });

      chip.appendChild(remove);
      box.insertBefore(chip, field);
      syncHidden();
    };

    box.querySelectorAll('.select-chip-remove').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.closest('.select-chip').remove();
        syncHidden();
      });
    });

    box.addEventListener('click', () => field.focus());

    field.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        createChip(field.value.replace(/,/g, ''));
        field.value = '';
      } else if (e.key === 'Backspace' && !field.value) {
        const chips = box.querySelectorAll('.select-chip');
        if (chips.length) {
          chips[chips.length - 1].remove();
          syncHidden();
        }
      }
    });

    syncHidden();
  });
}

function initStarRatings() {
  const ratings = document.querySelectorAll('[data-star-rating]');
  if (!ratings.length) return;

  ratings.forEach((group) => {
    const stars = group.querySelectorAll('.star-btn');
    const scoreId = group.getAttribute('data-rating-output');
    const output = scoreId ? document.getElementById(scoreId) : null;
    let current = Number(group.getAttribute('data-rating-value') || 0);

    const paint = (val) => {
      stars.forEach((star, idx) => {
        star.classList.toggle('is-active', idx < val);
      });
      if (output) output.textContent = `${val} / ${stars.length}`;
    };

    stars.forEach((star, idx) => {
      star.addEventListener('click', () => {
        current = idx + 1;
        paint(current);
      });
      star.addEventListener('mouseenter', () => paint(idx + 1));
    });

    group.addEventListener('mouseleave', () => paint(current));
    paint(current);
  });
}

function initFullCalendar() {
  const grid = document.querySelector('[data-full-calendar-grid]');
  const titleEl = document.querySelector('[data-full-calendar-title]');
  const prevBtn = document.querySelector('[data-full-calendar-nav="prev"]');
  const nextBtn = document.querySelector('[data-full-calendar-nav="next"]');
  const todayBtn = document.querySelector('[data-full-calendar-nav="today"]');
  if (!grid || !titleEl) return;

  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const today = new Date();
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();

  const sampleEvents = {
    5: [{ label: 'Rapat Tim', tone: 'primary' }],
    12: [{ label: 'Rilis v1.0', tone: 'success' }],
    19: [{ label: 'Review KPI', tone: 'primary' }, { label: 'Tagihan', tone: 'warning' }],
    24: [{ label: 'Backup Data', tone: 'success' }]
  };

  const render = () => {
    titleEl.textContent = `${months[viewMonth]} ${viewYear}`;
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    let html = '';
    for (let i = firstDay - 1; i >= 0; i -= 1) {
      html += `<div class="full-cal-cell is-outside"><span class="full-cal-day">${prevMonthDays - i}</span></div>`;
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const isToday = day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
      const events = sampleEvents[day] || [];
      const eventHtml = events
        .map((ev) => `<span class="cal-event cal-event-${ev.tone}" title="${ev.label}">${ev.label}</span>`)
        .join('');
      html += `<div class="full-cal-cell${isToday ? ' is-today' : ''}"><span class="full-cal-day">${day}</span>${eventHtml}</div>`;
    }

    const total = firstDay + daysInMonth;
    const remainder = total % 7 === 0 ? 0 : 7 - (total % 7);
    for (let day = 1; day <= remainder; day += 1) {
      html += `<div class="full-cal-cell is-outside"><span class="full-cal-day">${day}</span></div>`;
    }

    grid.innerHTML = html;
  };

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      viewMonth -= 1;
      if (viewMonth < 0) { viewMonth = 11; viewYear -= 1; }
      render();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      viewMonth += 1;
      if (viewMonth > 11) { viewMonth = 0; viewYear += 1; }
      render();
    });
  }
  if (todayBtn) {
    todayBtn.addEventListener('click', () => {
      viewYear = today.getFullYear();
      viewMonth = today.getMonth();
      render();
    });
  }

  render();
}

function initPricingToggle() {
  const buttons = document.querySelectorAll('[data-billing-toggle]');
  const prices = document.querySelectorAll('[data-price-monthly]');
  if (!buttons.length || !prices.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cycle = btn.getAttribute('data-billing-toggle');
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      prices.forEach((el) => {
        const val = cycle === 'yearly' ? el.getAttribute('data-price-yearly') : el.getAttribute('data-price-monthly');
        const unit = cycle === 'yearly' ? '/bln (tahunan)' : '/bln';
        el.innerHTML = `${val} <span>${unit}</span>`;
      });
    });
  });
}

function initChatComposer() {
  const form = document.querySelector('[data-chat-form]');
  const list = document.querySelector('[data-chat-messages]');
  const input = document.querySelector('[data-chat-input]');
  if (!form || !list || !input) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble is-me';
    bubble.textContent = text;
    list.appendChild(bubble);
    list.scrollTop = list.scrollHeight;
    input.value = '';
  });
}

window.NandX = { showToast };
