// Brand Logo Spin Animation
const brandLogo = document.getElementById('brandLogo');
const brandIcon = brandLogo?.querySelector('.brand-icon');

if (brandLogo && brandIcon) {
  brandLogo.addEventListener('click', () => {
    brandIcon.classList.remove('is-spinning');
    // Force reflow so the spin replays on every click
    void brandIcon.offsetWidth;
    brandIcon.classList.add('is-spinning');
  });
}

// 03 // CONTACT & NEXT STEPS Interactions
const openInquiryBtn = document.getElementById('openInquiryBtn');
const closeInquiryBtn = document.getElementById('closeInquiryBtn');
const inquiryDrawer = document.getElementById('inquiryDrawer');
const inquiryForm = document.getElementById('inquiryForm');
const inquiryStatus = document.getElementById('inquiryStatus');
const previewSandboxBtn = document.getElementById('previewSandboxBtn');

openInquiryBtn?.addEventListener('click', () => {
  if (!inquiryDrawer) return;
  inquiryDrawer.hidden = false;
  inquiryDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  inquiryDrawer.querySelector('input[name="name"]')?.focus();
});

closeInquiryBtn?.addEventListener('click', () => {
  if (inquiryDrawer) inquiryDrawer.hidden = true;
});

// Live Formspree Submission
inquiryForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(inquiryForm);
  const submitBtn = inquiryForm.querySelector('button[type="submit"]');

  if (inquiryStatus) inquiryStatus.textContent = 'Sending message...';
  if (submitBtn) submitBtn.disabled = true;

  try {
    const response = await fetch('https://formspree.io/f/mzegayrg', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      if (inquiryStatus) {
        inquiryStatus.textContent = 'Message sent! I’ll get back to you shortly.';
      }
      inquiryForm.reset();
    } else {
      if (inquiryStatus) {
        inquiryStatus.textContent =
          'Could not send right now. Please email Akoladeuzamoth@gmail.com directly.';
      }
    }
  } catch {
    if (inquiryStatus) {
      inquiryStatus.textContent =
        'Network error. Please check your connection and try again.';
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

previewSandboxBtn?.addEventListener('click', () => {
  if (typeof openUiModal === 'function') {
    openUiModal('pipeline');
  }
});

// 04 // SUPPORT & COLLABORATION Interaction
const supportCoffeeBtn = document.getElementById('supportCoffeeBtn');
supportCoffeeBtn?.addEventListener('click', () => {
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalActionLink = document.getElementById('modalActionLink');
  const modalBackdrop = document.getElementById('modalBackdrop');

  if (
    typeof openUiModal === 'function' &&
    modalKicker &&
    modalTitle &&
    modalBody &&
    modalActionLink &&
    modalBackdrop
  ) {
    modalKicker.textContent = 'SUPPORTER TIER // ONGOING BUILDS';
    modalTitle.textContent = 'Fuel the Next Test Suite & Build';
    modalBody.innerHTML =
      '<p><strong>Focus:</strong> Maintaining Playwright test suites, clean frontend UI builds, and open QA documentation.</p>' +
      '<p><strong>Channels:</strong> OPay and BTC Wallet details can be connected directly once live payment links are set.</p>';
    modalActionLink.href = '#contact';
    modalActionLink.textContent = 'Send a Note →';
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  }
});

// Dynamic Footer Year
const footerYear = document.getElementById('footerYear');
if (footerYear) footerYear.textContent = String(new Date().getFullYear());

// Test Suite Execution Simulation
const runSuiteBtn = document.getElementById('runSuiteBtn');
if (runSuiteBtn) {
  runSuiteBtn.addEventListener('click', () => {
    const originalText = runSuiteBtn.textContent;
    runSuiteBtn.disabled = true;
    runSuiteBtn.textContent = 'Running Suite (14/14)...';

    setTimeout(() => {
      runSuiteBtn.textContent = '✓ All 14 Tests Passed';
      setTimeout(() => {
        runSuiteBtn.disabled = false;
        runSuiteBtn.textContent = originalText;
      }, 1800);
    }, 900);
  });
}
