document.addEventListener('DOMContentLoaded', () => {
  const route = window.__SHAKTHI_ROUTE__ || window.location.pathname;
  const STORAGE_KEY = 'shakthi_sena_signup_draft';

  function loadDraft() {
    try {
      return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveDraft(patch) {
    const current = loadDraft();
    const next = { ...current, ...patch };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  }

  // Wire common "Back to Home" & "Log In" / "Sign Up" links
  document.querySelectorAll('a, button').forEach((el) => {
    const text = (el.textContent || '').trim();
    if (text.includes('Back to Home')) {
      if (el.tagName === 'A') el.setAttribute('href', '/');
      else el.addEventListener('click', () => (window.location.href = '/'));
    } else if (text === 'Log In' || text === 'Log in') {
      if (el.tagName === 'A') el.setAttribute('href', '/login');
      else if (route !== '/login' && route !== '/') {
        el.addEventListener('click', () => (window.location.href = '/login'));
      }
    } else if (text === 'Sign Up' || text === 'Sign up') {
      if (el.tagName === 'A') el.setAttribute('href', '/signup/step-1');
      else if (route === '/login' || route === '/') {
        el.addEventListener('click', () => (window.location.href = '/signup/step-1'));
      }
    }
  });

  // Route-specific wiring
  if (route === '/' || route === '/login') {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const form = document.querySelector('form');
    const errorEl = form ? form.querySelector('p.text-rose-500, p[class*="rose"]') : null;

    if (errorEl) {
      errorEl.style.display = 'none';
    }

    // Wire password Show/Hide button on login page
    document.querySelectorAll('button[type="button"]').forEach((btn) => {
      if (btn.textContent?.trim() === 'Show' && passwordInput) {
        btn.addEventListener('click', () => {
          const isPwd = passwordInput.type === 'password';
          passwordInput.type = isPwd ? 'text' : 'password';
          btn.textContent = isPwd ? 'Hide' : 'Show';
        });
      }
    });

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = emailInput ? emailInput.value.trim() : '';
        const password = passwordInput ? passwordInput.value : '';

        if (!email || !email.includes('@')) {
          if (errorEl) {
            errorEl.textContent = 'Enter a valid email address';
            errorEl.style.display = 'block';
          }
          return;
        }

        if (errorEl) errorEl.style.display = 'none';

        try {
          const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
          });
          const data = await res.json();
          if (!res.ok) {
            if (errorEl) {
              errorEl.textContent = data.error || 'Unable to log in';
              errorEl.style.display = 'block';
            }
            return;
          }
          const submitBtn = form.querySelector('button[type="submit"]');
          if (submitBtn) {
            submitBtn.textContent = `Signed in as ${data.user.email}`;
          }
        } catch {
          if (errorEl) {
            errorEl.textContent = 'Network error while signing in';
            errorEl.style.display = 'block';
          }
        }
      });
    }
  }

  if (route === '/signup' || route === '/signup/step-1') {
    const continueBtn = Array.from(document.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'Continue'
    );
    if (continueBtn) {
      continueBtn.addEventListener('click', () => {
        const checked = document.querySelector('input[name="account_type"]:checked');
        const accountType = checked ? checked.value : 'organization';
        saveDraft({ accountType });
        window.location.href = accountType === 'individual' ? '/signup/step-3' : '/signup/step-2';
      });
    }
  }

  if (route === '/signup/step-2') {
    const codeInput = document.getElementById('invite-code');
    const orgCard = document.querySelector('[data-purpose="org-verification-card"]');
    const form = document.querySelector('[data-purpose="invite-code-form"]');
    const backBtn = Array.from(document.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'Back'
    );

    let resolvedOrg = { code: 'SHKT-2026-COBALT', name: 'Cobalt Ridge Security' };

    if (codeInput) {
      codeInput.addEventListener('input', async () => {
        const code = codeInput.value.trim().toUpperCase();
        if (code.length < 4) return;
        try {
          const res = await fetch(`/api/orgs/resolve?code=${encodeURIComponent(code)}`);
          if (res.ok) {
            const data = await res.json();
            resolvedOrg = data.organization;
            if (orgCard) {
              const strong = orgCard.querySelector('strong');
              if (strong) strong.textContent = resolvedOrg.name;
            }
          }
        } catch {
          // ignore transient lookup failures
        }
      });
    }

    if (backBtn) {
      backBtn.addEventListener('click', () => (window.location.href = '/signup/step-1'));
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        saveDraft({
          inviteCode: codeInput ? codeInput.value.trim().toUpperCase() : resolvedOrg.code,
          organizationName: resolvedOrg.name,
        });
        window.location.href = '/signup/step-3';
      });
    }
  }

  if (route === '/signup/step-3') {
    const draft = loadDraft();
    const fullNameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('work-email');
    const backBtn = Array.from(document.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'Back'
    );
    const form = document.querySelector('form');

    if (draft.fullName && fullNameInput) fullNameInput.value = draft.fullName;
    if (draft.email && emailInput) emailInput.value = draft.email;

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        window.location.href = draft.accountType === 'individual' ? '/signup/step-1' : '/signup/step-2';
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        saveDraft({
          fullName: fullNameInput ? fullNameInput.value.trim() : 'Jordan Alvarez',
          email: emailInput ? emailInput.value.trim() : 'jordan@cobaltridge.io',
        });
        window.location.href = '/signup/step-4';
      });
    }
  }

  if (route === '/signup/step-4') {
    const backBtn = Array.from(document.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'Back'
    );
    const form = document.querySelector('form');

    // Make single-select option grids interactive
    if (form) {
      form.querySelectorAll('.grid').forEach((grid) => {
        const buttons = Array.from(grid.querySelectorAll('button[type="button"]'));
        buttons.forEach((btn) => {
          btn.addEventListener('click', () => {
            buttons.forEach((b) => {
              b.className = b.className
                .replace(/border-2 border-\[#3279c4\] bg-\[#3279c4\]\/10 text-\[#3279c4\] font-semibold shadow-sm/g, '')
                .trim();
              if (!b.className.includes('border-slate-200')) {
                b.classList.add('border', 'border-slate-200', 'bg-white', 'text-slate-700', 'font-medium');
              }
            });
            btn.classList.remove('border', 'border-slate-200', 'bg-white', 'text-slate-700', 'font-medium');
            btn.classList.add('border-2', 'border-[#3279c4]', 'bg-[#3279c4]/10', 'text-[#3279c4]', 'font-semibold', 'shadow-sm');
          });
        });
      });

      if (backBtn) {
        backBtn.addEventListener('click', () => (window.location.href = '/signup/step-3'));
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const lang = document.getElementById('preferred-language')?.value || 'en';
        const ageGroup = document.getElementById('age-group')?.value || '26-40';
        saveDraft({ preferences: { preferredLanguage: lang, ageGroup } });
        window.location.href = '/signup/step-5';
      });
    }
  }

  if (route === '/signup/step-5') {
    const draft = loadDraft();
    const summaryBox = document.querySelector('[data-purpose="review-summary-box"]');
    if (summaryBox) {
      const rows = summaryBox.querySelectorAll(':scope > div');
      if (rows[0] && draft.fullName) {
        const val = rows[0].querySelector('span:last-child');
        if (val) val.textContent = draft.fullName;
      }
      if (rows[1] && draft.email) {
        const val = rows[1].querySelector('span:last-child');
        if (val) val.textContent = draft.email;
      }
      if (rows[2] && draft.accountType) {
        const val = rows[2].querySelector('span:last-child');
        if (val) val.textContent = draft.accountType === 'individual' ? 'Individual' : 'Organization';
      }
      if (rows[3] && draft.organizationName) {
        const val = rows[3].querySelector('span:last-child');
        if (val) val.innerHTML = `${draft.organizationName} <span class="text-slate-400 font-normal text-xs">(via invite code)</span>`;
      }
    }

    const backBtn = Array.from(document.querySelectorAll('button')).find(
      (b) => b.textContent?.trim() === 'Back'
    );
    const form = document.querySelector('form');

    if (backBtn) {
      backBtn.addEventListener('click', () => (window.location.href = '/signup/step-4'));
    }

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          await fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(draft),
          });
        } catch {
          // continue to verification screen
        }
        window.location.href = '/signup/verify-email';
      });
    }
  }

  if (route === '/signup/verify-email') {
    const draft = loadDraft();
    if (draft.email) {
      const emailSpan = document.querySelector('p span.font-semibold');
      if (emailSpan) emailSpan.textContent = draft.email;
    }
    document.querySelectorAll('a').forEach((a) => {
      if (a.textContent?.includes('Wrong email')) {
        a.setAttribute('href', '/signup/step-3');
      }
    });
  }
});
