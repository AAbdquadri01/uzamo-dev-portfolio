// 1. Mobile Hamburger Menu
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const openIcon = document.getElementById('menu-open-icon');
const closeIcon = document.getElementById('menu-close-icon');

function toggleMobileMenu(forceClose = false) {
  if (!mobileDrawer || !openIcon || !closeIcon) return;
  const shouldOpen = forceClose ? false : mobileDrawer.classList.contains('hidden');
  mobileDrawer.classList.toggle('hidden', !shouldOpen);
  openIcon.classList.toggle('hidden', shouldOpen);
  closeIcon.classList.toggle('hidden', !shouldOpen);
}

mobileMenuBtn?.addEventListener('click', () => toggleMobileMenu());
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => toggleMobileMenu(true));
});

// 2. Shared Toast Notification
const toast = document.getElementById('toast');
let toastTimer;

function showToast(text, duration = 3600) {
  if (!toast) return;
  toast.textContent = text;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), duration);
}

// 3. Case Study & Test Log Modal
const projectDetails = {
  audit: {
    live: {
      title: '1. Manual & Security Test Cases (Zephyr)',
      subtitle: 'Approved Test Cases • Ecommerce QA Space',
      body: '<p>Structured manual and security test cases in Jira &amp; Zephyr covering Amazon search, Klarna checkout, HTTP security headers, session cookies, and input sanitization.</p>',
    },
    code: {
      title: 'Zephyr Approved Test Case Log',
      subtitle: '✓ ECQ-T1..T9 & SEC-T1..T5 Approved',
      body: `<pre><code>Space: Ecommerce QA (Jira + Zephyr)
  ✓ ECQ-T1, ECQ-T2, ECQ-T3 › Search, cart &amp; Klarna checkout APPROVED
  ✓ ECQ-T9                 › Welcome gate dismissal &amp; session persistence
  ✓ SEC-T1..T5             › Security headers, cookies &amp; sanitization</code></pre>`,
    },
  },
  traceability: {
    live: {
      title: '2. Requirements Traceability Matrix (Zephyr)',
      subtitle: 'ECQ-1 & ECQ-2 Linked to Test Cases',
      body: '<p>Jira/Zephyr traceability linking requirements <strong>ECQ-1</strong> (Product Search &amp; Filter) and <strong>ECQ-2</strong> (E2E Cart Management &amp; Checkout Flow) to approved cases <strong>ECQ-T1</strong> and <strong>ECQ-T2</strong>.</p>',
    },
    code: {
      title: 'Traceability Coverage Breakdown',
      subtitle: '✓ 2 of 2 Requirements Covered',
      body: `<pre><code>ECQ-1 (Product Search &amp; Filter)  → ECQ-T1 [APPROVED]
ECQ-2 (Cart &amp; Checkout Flow)     → ECQ-T2 [APPROVED]
Execution status on report: NOT EXECUTED (06/Dec/26)</code></pre>`,
    },
  },
  ecommerce: {
    live: {
      title: '3. E-Commerce Playwright & GitHub Actions Gate',
      subtitle: '13 Passing CI Workflow Runs • main Branch',
      body: '<p>Automated Playwright smoke, network resilience, and security suites running on pushes to <code>main</code> in GitHub Actions, including <code>Playwright Tests #13</code> (1m 21s).</p>',
    },
    code: {
      title: 'GitHub Actions CI Workflow Summary',
      subtitle: '✓ Latest Run #13 Passed (1m 21s)',
      body: `<pre><code>Repo: AAbdquadri01/ecommerce-qa-playwright
Branch: main
  ✓ #13 Update security checks Playwright suite (1m 21s)
  ✓ #12 Polish README for recruiters (1m 4s)
  ✓ #11 Add network resilience &amp; 500 error mocking tests</code></pre>`,
    },
  },
};

const infoModal = document.getElementById('info-modal');
const modalTitle = document.getElementById('modal-title');
const modalSubtitle = document.getElementById('modal-subtitle');
const modalBody = document.getElementById('modal-body');

function closeInfoModal() {
  infoModal?.classList.add('hidden');
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-modal-type]');
  if (!trigger || !infoModal) return;
  const content = projectDetails[trigger.dataset.project]?.[trigger.dataset.modalType];
  if (!content) return;
  modalTitle.textContent = content.title;
  modalSubtitle.textContent = content.subtitle;
  modalBody.innerHTML = content.body;
  infoModal.classList.remove('hidden');
});

document.getElementById('close-info-modal')?.addEventListener('click', closeInfoModal);
infoModal?.addEventListener('click', (e) => {
  if (e.target === infoModal) closeInfoModal();
});

// 4. Proof Screenshot Zoom Lightbox
const zoomModal = document.getElementById('zoom-modal');
const zoomImg = document.getElementById('zoom-img');
const zoomTitle = document.getElementById('zoom-title');

function closeZoomModal() {
  if (!zoomModal) return;
  zoomModal.classList.add('hidden');
  if (zoomImg) zoomImg.src = '';
}

document.querySelectorAll('[data-zoom-src]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!zoomModal || !zoomImg || !zoomTitle) return;
    zoomImg.src = btn.dataset.zoomSrc;
    zoomImg.alt = btn.dataset.zoomTitle || 'QA proof screenshot';
    zoomTitle.textContent = btn.dataset.zoomTitle || 'QA Proof Preview';
    zoomModal.classList.remove('hidden');
  });
});

document.getElementById('close-zoom-modal')?.addEventListener('click', closeZoomModal);
zoomModal?.addEventListener('click', (e) => {
  if (e.target === zoomModal) closeZoomModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeInfoModal();
    closeZoomModal();
    addModal?.classList.add('hidden');
  }
});

// 5. Add New Project (Modular Demo)
const addModal = document.getElementById('add-project-modal');
const projectsGrid = document.getElementById('projects-grid');
const addForm = document.getElementById('add-project-form');

document.getElementById('open-add-project-btn')?.addEventListener('click', () => addModal?.classList.remove('hidden'));
document.getElementById('close-add-modal')?.addEventListener('click', () => addModal?.classList.add('hidden'));
document.getElementById('cancel-add-modal')?.addEventListener('click', () => addModal?.classList.add('hidden'));
addModal?.addEventListener('click', (e) => {
  if (e.target === addModal) addModal.classList.add('hidden');
});

addForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('new-proj-title')?.value.trim() || '';
  const badge = document.getElementById('new-proj-tests')?.value.trim() || '';
  const tags = (document.getElementById('new-proj-tags')?.value || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
  if (!title || !projectsGrid) return;

  const card = document.createElement('article');
  card.className = 'project-card glass glass-hover';

  const thumb = document.createElement('div');
  thumb.className = 'proof-thumb proof-thumb-placeholder';
  const thumbLabel = document.createElement('span');
  thumbLabel.className = 'proof-thumb-label';
  thumbLabel.textContent = 'NEW CASE STUDY';
  thumb.appendChild(thumbLabel);

  const info = document.createElement('div');
  info.className = 'project-info';

  const heading = document.createElement('h3');
  heading.textContent = title;

  const status = document.createElement('div');
  status.className = 'status-badge';
  status.textContent = `✓ Playwright: ${badge}`;

  const tagRow = document.createElement('div');
  tagRow.className = 'tag-row';
  tags.forEach((tag) => {
    const tagEl = document.createElement('span');
    tagEl.textContent = tag;
    tagRow.appendChild(tagEl);
  });

  info.append(heading, status, tagRow);

  const actions = document.createElement('div');
  actions.className = 'project-actions';
  const cta = document.createElement('a');
  cta.href = '#contact';
  cta.className = 'btn btn-primary btn-sm';
  cta.textContent = 'Request Demo';
  actions.appendChild(cta);

  card.append(thumb, info, actions);
  projectsGrid.prepend(card);

  addForm.reset();
  addModal?.classList.add('hidden');
  showToast('New project card added to the top of the grid!');
});

// 6. Interactive Support Widget (Presets, Tabs, Copy)
const tierBtns = document.querySelectorAll('.tier-btn');
const selectedAmountText = document.getElementById('selected-amount-text');
const ctaAmount = document.getElementById('cta-amount');

tierBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    tierBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const focus = btn.dataset.amount || 'QA Audit';
    if (selectedAmountText) selectedAmountText.textContent = focus;
    if (ctaAmount) ctaAmount.textContent = focus;
  });
});

const tabBtns = document.querySelectorAll('.tab-btn');
const panels = {
  tipjar: document.getElementById('panel-tipjar'),
  grey: document.getElementById('panel-grey'),
  crypto: document.getElementById('panel-crypto'),
};

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    Object.entries(panels).forEach(([key, panel]) => {
      panel?.classList.toggle('hidden', key !== btn.dataset.tab);
    });
  });
});

document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const el = document.getElementById(btn.dataset.copy);
    if (!el) return;
    try {
      await navigator.clipboard.writeText(el.textContent.trim());
      showToast('Copied to clipboard!', 2800);
    } catch {
      showToast('Select and copy manually.', 2800);
    }
  });
});

// 7. Contact Form Validation & Toast
const contactForm = document.getElementById('contact-form');
const formError = document.getElementById('form-error');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('full-name')?.value.trim() || '';
  const email = document.getElementById('email')?.value.trim() || '';
  const message = document.getElementById('message')?.value.trim() || '';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    if (formError) formError.textContent = 'Please fill in your name, email address, and project details.';
    return;
  }
  if (!emailRegex.test(email)) {
    if (formError) formError.textContent = 'Please enter a valid email address.';
    return;
  }

  if (formError) formError.textContent = '';
  contactForm.reset();
  showToast("Message received! I'll reply within 24 hours.");
});
