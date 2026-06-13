const API = 'http://127.0.0.1:5050';
const ADMIN_USER = 'younes';
const ADMIN_PASS = 'YounesChahi97@';

const state = { user: null };

function bootstrap() {
  var savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  window.fetch(API + '/api/session', { credentials: 'include' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      state.user = data.ok ? data.user : null;
      if (!state.user) {
        window.location.href = '/';
        return;
      }
      if (window.location.pathname.indexOf('admin.html') !== -1) {
        if (state.user.username !== ADMIN_USER || state.user.role !== 'admin') {
          window.location.href = '/dashboard.html';
          return;
        }
        initAdmin();
      } else if (window.location.pathname.indexOf('dashboard.html') !== -1) {
        if (state.user.role === 'admin') {
          window.location.href = '/admin.html';
          return;
        }
        initUserDashboard();
      }
      render();
    });
}

function render() {
  var dashName = document.getElementById('dash-user-name');
  var adminName = document.getElementById('admin-user-name');
  var adminEmail = document.getElementById('admin-user-email');
  var siteName = document.getElementById('site-name-display');
  if (dashName) dashName.textContent = state.user ? state.user.username : 'User';
  if (adminName) adminName.textContent = state.user ? state.user.username : 'Admin';
  if (adminEmail && state.user) adminEmail.textContent = state.user.email || 'admin@example.com';
  if (siteName && state.user) siteName.textContent = state.user.site_name || 'Nebulous';
}

function initUserDashboard() {
  var balanceEl = document.getElementById('balance-amount');
  if (balanceEl && state.user) {
    balanceEl.textContent = Number(state.user.balance || 0).toLocaleString('fr-DZ');
  }
  renderUserServices();
}

function renderUserServices() {
  var container = document.getElementById('dash-services');
  if (!container || !state.user) return;
  container.innerHTML = '';
  var services = [
    { id: 'software', name: 'Software Development', price: 500, desc: 'Desktop + Android packages, web platforms, integrations.' },
    { id: 'cloud', name: 'Cloud Solutions', price: 350, desc: 'VPS, domains, hosting, backups, monitoring.' },
    { id: 'ai', name: 'AI Integration', price: 800, desc: 'Automation, forecasting, recommendations, assistants.' }
  ];
  var unlocked = state.unlocked || [];
  services.forEach(function (s) {
    var isUnlocked = unlocked.indexOf(s.id) !== -1;
    var el = document.createElement('div');
    el.className = 'dash-service ' + (isUnlocked ? 'unlocked' : 'locked');
    el.innerHTML = '<h3>' + s.name + '</h3>' +
      '<p>' + s.desc + '</p>' +
      '<p><strong>' + s.price.toLocaleString('fr-DZ') + ' DZD</strong></p>' +
      (!isUnlocked ? '<button class="service-toggle">Unlock</button>' : '<span class="badge">Unlocked</span>');
    container.appendChild(el);
  });
}

function initAdmin() {
  render();
  loadUsersAndTable().then(renderAdminStats);
  loadAdminBalance();

  var searchInput = document.getElementById('user-search');
  var roleFilter = document.getElementById('role-filter');
  searchInput && (searchInput.oninput = function () { renderAdminUsersTable(); });
  roleFilter && (roleFilter.onchange = function () { renderAdminUsersTable(); });

  wireSidebar();
  wireSettings();
  wireProfileMenu();
  wireNavToggle();
}

function getAdminSessionToken() {
  return new Promise(function(resolve, reject) {
    window.fetch(API + '/api/session', { credentials: 'include' })
      .then(function(r) { return r.json(); })
      .then(function(data) {
        if (data.ok && data.user && data.user.username === ADMIN_USER && data.user.role === 'admin') return resolve(data.user);
        return reject(new Error('Forbidden'));
      })
      .catch(reject);
  });
}

function loadAdminBalance() {
  getAdminSessionToken()
    .then(function() {
      return window.fetch(API + '/api/admin', { credentials: 'include' }).then(function(r){return r.json();});
    })
    .then(function(data) {
      if (!data.ok) return;
      var users = data.users || [];
      var el = document.getElementById('admin-balance-amount');
      var balance = users
        .filter(function(u){ return u.username === ADMIN_USER; })
        .reduce(function(sum,u){ return sum + (Number(u.balance)||0); }, 0);
      if (el) el.textContent = Number(balance || 0).toLocaleString('fr-DZ');
    })
    .catch(function() {});
}

function renderAdminStats() {
  var users = state._adminUsers || [];
  var totalBalance = users.reduce(function (sum, u) { return sum + (Number(u.balance) || 0); }, 0);
  var unlockedSet = {};
  users.forEach(function (u) {
    (u.unlocked || '').split(',').filter(Boolean).forEach(function (s) { unlockedSet[s] = true; });
  });
  var admins = users.filter(function (u) { return u.role === 'admin'; }).length;
  setText('stat-users', users.length);
  setText('stat-balance', totalBalance.toLocaleString('fr-DZ'));
  setText('stat-unlocked', Object.keys(unlockedSet).length);
  setText('stat-admins', admins);
}

function setText(id, value) {
  var el = document.getElementById(id);
  if (el) el.textContent = value;
}

function loadUsersAndTable() {
  return window.fetch(API + '/api/admin', { credentials: 'include' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data.ok) throw new Error(data.error || 'Failed to load users');
      state._adminUsers = data.users || [];
      renderAdminUsersTable();
      return state._adminUsers;
    })
    .catch(function () { state._adminUsers = []; renderAdminUsersTable(); });
}

function renderAdminUsersTable() {
  var usersEl = document.getElementById('admin-users');
  var balancesEl = document.getElementById('admin-balances');
  if (!usersEl) return;

  var users = (state._adminUsers || []).slice();
  var search = ((document.getElementById('user-search') && document.getElementById('user-search').value) || '').toLowerCase();
  var role = (document.getElementById('role-filter') && document.getElementById('role-filter').value) || 'all';
  users = users.filter(function (u) {
    var matchSearch = (u.username || '').toLowerCase().indexOf(search) !== -1;
    var matchRole = role === 'all' || u.role === role;
    return matchSearch && matchRole;
  });

  usersEl.innerHTML = '';
  if (balancesEl) balancesEl.innerHTML = '';

  if (!users.length) {
    usersEl.innerHTML = '<tr><td colspan="5" style="color:var(--muted);text-align:center;">No users found.</td></tr>';
    return;
  }

  users.forEach(function (u) {
    usersEl.innerHTML += '<tr>' +
      '<td>' + escapeHtml(u.username || '') + '</td>' +
      '<td>' + escapeHtml(u.role || 'user') + '</td>' +
      '<td>' + Number(u.balance || 0).toLocaleString('fr-DZ') + '</td>' +
      '<td>' + escapeHtml((u.unlocked || '').trim() || '-') + '</td>' +
      '<td>' +
        '<button class="btn btn-ghost" data-action="toggle-role" data-id="' + u.id + '">' + (u.role === 'admin' ? 'Make user' : 'Make admin') + '</button>' +
        '<button class="btn btn-danger" data-action="delete" data-id="' + u.id + '">Delete</button>' +
      '</td>' +
    '</tr>';

    if (balancesEl) {
      balancesEl.innerHTML += '<div class="admin-item"><div class="admin-meta"><div class="admin-name">' + escapeHtml(u.username || '') + '</div><div class="admin-muted">Set new balance</div></div>' +
        '<div class="admin-actions"><input type="number" value="' + Math.round(Number(u.balance) || 0) + '" data-balance-id="' + u.id + '"><button class="btn btn-primary" data-action="balance" data-id="' + u.id + '">Save</button></div>';
    }
  });
}

function wireSidebar() {
  var buttons = document.querySelectorAll('.sidebar-btn');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var target = btn.getAttribute('data-panel');
      document.querySelectorAll('.panel').forEach(function (p) { p.classList.add('hidden'); });
      var panel = document.getElementById(target);
      if (panel) panel.classList.remove('hidden');
      if (target === 'panel-users') {
        loadUsersAndTable().then(renderAdminStats);
      }
      if (target === 'panel-overview') {
        renderAdminStats();
      }
    });
  });
}

function wireSettings() {
  var getBtn = document.getElementById('get-settings');
  var saveBtn = document.getElementById('save-settings');
  var statusEl = document.getElementById('settings-status');
  if (getBtn) {
    getBtn.addEventListener('click', function () {
      window.fetch(API + '/api/admin/settings', { credentials: 'include' })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data.ok) throw new Error(data.error || 'Failed to load settings');
          var s = data.settings || {};
          var nameEl = document.getElementById('setting-site-name');
          var sloganEl = document.getElementById('setting-slogan');
          var themeEl = document.getElementById('setting-theme');
          if (nameEl) nameEl.value = s.site_name || '';
          if (sloganEl) sloganEl.value = s.slogan || '';
          if (themeEl) themeEl.value = s.theme || 'light';
          if (statusEl) statusEl.textContent = 'Loaded.';
          setTimeout(function () { if (statusEl) statusEl.textContent = ''; }, 1500);
        })
        .catch(function (err) { alert(err.message); });
    });
  }
  if (saveBtn) {
    saveBtn.addEventListener('click', function () {
      var payload = {
        site_name: (document.getElementById('setting-site-name') && document.getElementById('setting-site-name').value) || '',
        slogan: (document.getElementById('setting-slogan') && document.getElementById('setting-slogan').value) || '',
        theme: (document.getElementById('setting-theme') && document.getElementById('setting-theme').value) || 'light'
      };
      window.fetch(API + '/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data.ok) throw new Error(data.error || 'Failed to save settings');
          if (statusEl) statusEl.textContent = 'Saved.';
          setTimeout(function () { if (statusEl) statusEl.textContent = ''; }, 1500);
        })
        .catch(function (err) { alert(err.message); });
    });
  }
}

function wireProfileMenu() {
  var btn = document.getElementById('profile-btn');
  var menu = document.getElementById('profile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', function(ev) {
    ev.stopPropagation();
    menu.classList.toggle('hidden');
  });
  window.document.addEventListener('click', function(ev) {
    if (menu && !menu.contains(ev.target) && ev.target !== btn) {
      menu.classList.add('hidden');
    }
  });
  var nameEl = document.getElementById('admin-user-name');
  var emailEl = document.getElementById('admin-user-email');
  if (nameEl && state.user) nameEl.textContent = state.user.username || 'Admin';
  if (emailEl && state.user) emailEl.textContent = state.user.email || 'admin@example.com';

  var profileSettingsBtn = document.getElementById('profile-settings-btn');
  var avatarChangeBtn = document.getElementById('avatar-change-btn');

  var profileModal = document.getElementById('profile-modal');
  var profileModalClose = document.getElementById('profile-modal-close');
  var statusEl = document.getElementById('profile-status');

  if (profileSettingsBtn) {
    profileSettingsBtn.addEventListener('click', function() {
      loadProfile();
      if (statusEl) statusEl.textContent = 'Profile settings opened.';
      setTimeout(function(){ if (statusEl) statusEl.textContent = ''; }, 1500);
      if (profileModal) profileModal.classList.remove('hidden');
    });
  }

  if (profileModalClose) {
    profileModalClose.addEventListener('click', function() {
      profileModal.classList.add('hidden');
    });
  }
  if (profileModal) {
    profileModal.addEventListener('click', function(ev) {
      if (ev.target.classList.contains('modal-overlay')) {
        profileModal.classList.add('hidden');
      }
    });
  }

  if (avatarChangeBtn) {
    avatarChangeBtn.addEventListener('click', function() {
      var input = document.getElementById('modal-avatar-input');
      if (!input) {
        input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.id = 'modal-avatar-input';
      }
      input.onchange = function(ev) {
        var file = ev.target.files && ev.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function(e) {
          var preview = document.getElementById('modal-avatar-preview');
          var headerPreview = document.getElementById('profile-avatar-preview');
          if (preview) preview.src = e.target.result;
          if (headerPreview) headerPreview.src = e.target.result;
          if (statusEl) statusEl.textContent = 'Avatar preview updated from: ' + file.name;
          setTimeout(function(){ if (statusEl) statusEl.textContent = ''; }, 2000);
        };
        reader.readAsDataURL(file);
      };
      input.click();
    });
  }

  var avatarBtn = document.getElementById('modal-avatar-btn');
  var avatarInput = document.getElementById('modal-avatar-input');
  var removeBtn = document.getElementById('modal-avatar-remove');
  if (avatarBtn && avatarInput) {
    avatarBtn.addEventListener('click', function() {
      avatarInput.click();
    });
  }
  if (removeBtn) {
    removeBtn.addEventListener('click', function() {
      var preview = document.getElementById('modal-avatar-preview');
      var headerPreview = document.getElementById('profile-avatar-preview');
      if (preview) preview.src = 'assets/img/logo.png';
      if (headerPreview) headerPreview.src = 'assets/img/logo.png';
      if (statusEl) statusEl.textContent = 'Avatar reset.';
      setTimeout(function(){ if (statusEl) statusEl.textContent = ''; }, 1500);
    });
  }

  // Profile form
  var profileForm = document.getElementById('profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var payload = collectProfileForm();
      window.fetch(API + '/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      })
      .then(function(r){ return r.json(); })
      .then(function(data) {
        if (!data.ok) throw new Error(data.error || 'Save failed.');
        if (statusEl) statusEl.textContent = 'Saved.';
        setTimeout(function(){ if (statusEl) statusEl.textContent = ''; }, 1500);
      })
      .catch(function(err){ alert(err.message); });
    });
  }

  function collectProfileForm() {
    var vals = function(id){ var el = document.getElementById(id); return el ? el.value : ''; };
    var checks = function(id){ var el = document.getElementById(id); return el ? el.checked : false; };
    return {
      fullname: vals('profile-fullname'),
      phone: vals('profile-phone'),
      bio: vals('profile-bio'),
      theme: vals('profile-theme'),
      language: vals('profile-language'),
      currency: vals('profile-currency'),
      timezone: vals('profile-timezone'),
      notif_email: checks('notif-email'),
      notif_users: checks('notif-users'),
      notif_security: checks('notif-security'),
      notif_push: checks('notif-push'),
      api_key: vals('api-key'),
      connected_google: vals('google-account'),
      connected_github: vals('github-account'),
      two_fa_enabled: checks('profile-2fa'),
      current_password: vals('profile-current-password'),
      new_password: vals('profile-new-password'),
      confirm_password: vals('profile-confirm-password')
    };
  }

  function loadProfile() {
    window.fetch(API + '/api/profile', { credentials: 'include' })
    .then(function(r){ return r.json(); })
    .then(function(data) {
      if (!data.ok) throw new Error(data.error);
      var p = data.profile || {};
      var set = function(id, val){ var el = document.getElementById(id); if (el) el.value = (val == null ? '' : val); };
      var check = function(id, val){ var el = document.getElementById(id); if (el) el.checked = !!val; };
      set('profile-fullname', p.fullname);
      set('profile-phone', p.phone);
      set('profile-bio', p.bio);
      set('profile-username', state.user ? state.user.username : '');
      set('profile-email', state.user ? (state.user.email || '') : '');
      set('profile-theme', p.theme);
      set('profile-language', p.language);
      set('profile-currency', p.currency);
      set('profile-timezone', p.timezone);
      check('notif-email', p.notif_email);
      check('notif-users', p.notif_users);
      check('notif-security', p.notif_security);
      check('notif-push', p.notif_push);
      set('api-key', p.api_key);
      set('google-account', p.connected_google);
      set('github-account', p.connected_github);
      check('profile-2fa', p.two_fa_enabled);
      if (statusEl) statusEl.textContent = 'Profile loaded.';
      setTimeout(function(){ if (statusEl) statusEl.textContent = ''; }, 1200);
      updateConnectedStatus(p);
    })
    .catch(function(err){ if (statusEl) { statusEl.textContent = err.message; setTimeout(function(){ statusEl.textContent=''; }, 2000); } });
  }

  if (profileModal) {
    profileModal.addEventListener('transitionend', function() {
      if (!profileModal.classList.contains('hidden')) loadProfile();
    });
  }

  var revealBtn = document.getElementById('reveal-api-key');
  var apiKeyInput = document.getElementById('api-key');
  if (revealBtn && apiKeyInput) {
    revealBtn.addEventListener('click', function() {
      apiKeyInput.type = apiKeyInput.type === 'password' ? 'text' : 'password';
    });
  }
  var copyBtn = document.getElementById('copy-api-key');
  if (copyBtn && apiKeyInput) {
    copyBtn.addEventListener('click', function() {
      if (navigator.clipboard && apiKeyInput.value) {
        navigator.clipboard.writeText(apiKeyInput.value);
        copyBtn.textContent = '✅ Copied';
        setTimeout(function(){ copyBtn.textContent = '📋 Copy'; }, 1500);
      }
    });
  }
}

function wireNavToggle() {
  var homeBtn = document.getElementById('nav-home');
  if (!homeBtn) return;
  if (location.pathname.indexOf('admin.html') !== -1) {
    homeBtn.textContent = 'Go to Website';
    homeBtn.href = '/';
  } else {
    homeBtn.textContent = 'Go to Dashboard';
    homeBtn.href = '/admin.html';
  }
}

function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

document.addEventListener('click', function (e) {
  var btn = e.target;
  if (!btn || !btn.dataset || !btn.dataset.action) return;
  var id = Number(btn.dataset.id);
  if (!id) return;

  if (btn.dataset.action === 'delete') {
    if (!confirm('Delete this user?')) return;
    window.fetch(API + '/api/admin/users/' + id, { method: 'DELETE', credentials: 'include' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data.ok) throw new Error(data.error || 'Delete failed');
        loadUsersAndTable().then(renderAdminStats);
      })
      .catch(function (err) { alert(err.message); });
  }

  if (btn.dataset.action === 'balance') {
    var input = document.querySelector('[data-balance-id="' + id + '"]');
    var value = input ? input.value : '';
    if (value === '' || isNaN(value)) { alert('Enter a valid balance.'); return; }
    window.fetch(API + '/api/admin/users/' + id + '/balance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ balance: Math.round(Number(value)) })
    })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data.ok) throw new Error(data.error || 'Balance update failed');
      loadUsersAndTable().then(renderAdminStats);
    })
    .catch(function (err) { alert(err.message); });
  }

  if (btn.dataset.action === 'toggle-role') {
    if (!confirm('Change this user\'s role?')) return;
    window.fetch(API + '/api/admin/users/' + id + '/role', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ role: btn.textContent.indexOf('Make user') !== -1 ? 'user' : 'admin' })
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data.ok) throw new Error(data.error || 'Role update failed');
        loadUsersAndTable().then(renderAdminStats);
      })
      .catch(function (err) { alert(err.message); });
  }
});

document.addEventListener('click', function (e) {
  var btn = e.target;
  if (!btn || btn.className.indexOf('service-toggle') === -1) return;
  if (!state.user || state.user.role === 'admin') return;
  var text = btn.textContent || '';
  if (text !== 'Unlock') return;
  var card = btn.parentElement;
  var h3 = card ? card.querySelector('h3') : null;
  var name = h3 ? h3.textContent : '';
  var priceMap = { 'Software Development': 500, 'Cloud Solutions': 350, 'AI Integration': 800 };
  var serviceMap = { 'Software Development': 'software', 'Cloud Solutions': 'cloud', 'AI Integration': 'ai' };
  var price = priceMap[name];
  var serviceId = serviceMap[name];
  if (!serviceId || !price) return;

  window.fetch(API + '/api/unlock', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: state.user.id, service_id: serviceId }),
    credentials: 'include'
  })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data.ok) throw new Error(data.error || 'Failed to unlock');
      state.user = data.user;
      render();
      renderUserServices();
    })
    .catch(function (err) { alert(err.message); });
});

var logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', function () {
    window.fetch(API + '/api/logout', { method: 'POST', credentials: 'include' }).then(function () {
      window.location.href = '/';
    });
  });
}

window.addEventListener('storage', function () {
  window.fetch(API + '/api/session', { credentials: 'include' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      state.user = data.ok ? data.user : null;
      render();
    });
});

bootstrap();

// Profile modal tabs
(function() {
  var tabs = document.querySelectorAll('.settings-tabs .tab');
  var contents = document.querySelectorAll('.tab-content');
  function switchTab(selected) {
    if (!tabs.length || !contents.length) return;
    var target = selected.getAttribute('data-tab');
    tabs.forEach(function(t) { t.classList.toggle('active', t === selected); });
    contents.forEach(function(c) { c.classList.toggle('hidden', c.id !== target); });
  }
  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() { switchTab(tab); });
  });
  var firstTab = tabs[0];
  if (firstTab) switchTab(firstTab);
})();

// Theme change watcher for dashboard/admin pages
(function() {
  var node = document.documentElement;
  var observer = new MutationObserver(function() {
    var theme = node.getAttribute('data-theme');
    if (theme) {
      localStorage.setItem('theme', theme);
      var themeSelect = document.getElementById('setting-theme');
      if (themeSelect) themeSelect.value = theme;
    }
  });
  observer.observe(node, { attributes: true, attributeFilter: ['data-theme'] });
})();
