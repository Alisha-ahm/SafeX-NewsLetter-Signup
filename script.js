/**
 * SafeX Newsletter Signup Widget - Client-Side Logic & Validation
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const form = document.getElementById('newsletter-form');
  const nameInput = document.getElementById('user-name');
  const emailInput = document.getElementById('user-email');
  const nameGroup = nameInput.closest('.form-group');
  const emailGroup = emailInput.closest('.form-group');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const submitBtn = document.getElementById('submit-btn');
  const btnText = submitBtn.querySelector('.btn-text');
  const btnSpinner = submitBtn.querySelector('.btn-spinner');
  const btnArrow = submitBtn.querySelector('.btn-arrow');
  const successState = document.getElementById('success-state');
  const subscribedName = document.getElementById('subscribed-name');
  const subscribedEmail = document.getElementById('subscribed-email');
  const resetBtn = document.getElementById('reset-btn');

  // View Switcher Elements
  const mainContent = document.getElementById('main-content');
  const switcherBtns = document.querySelectorAll('.switch-btn');
  const widgetCard = document.getElementById('safex-newsletter-widget');
  const standaloneTarget = document.getElementById('standalone-target');
  const sidebarTarget = document.getElementById('sidebar-target');
  const footerWidgetSlot = document.getElementById('footer-widget-slot');

  // Email Regex RFC 5322 Compliant validation pattern
  const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  /**
   * Validate Email Input
   * @returns {boolean} isValid
   */
  function validateEmail() {
    const value = emailInput.value.trim();
    
    if (!value) {
      setError(emailGroup, emailError, 'Email address is required.');
      emailInput.setAttribute('aria-invalid', 'true');
      return false;
    }

    if (!EMAIL_REGEX.test(value)) {
      setError(emailGroup, emailError, 'Please enter a valid email address (e.g. name@domain.com).');
      emailInput.setAttribute('aria-invalid', 'true');
      return false;
    }

    setSuccess(emailGroup, emailError);
    emailInput.removeAttribute('aria-invalid');
    return true;
  }

  /**
   * Validate Name Input (Optional field, but validate length/characters if provided)
   * @returns {boolean} isValid
   */
  function validateName() {
    const value = nameInput.value.trim();

    if (value && value.length < 2) {
      setError(nameGroup, nameError, 'Name must be at least 2 characters if provided.');
      nameInput.setAttribute('aria-invalid', 'true');
      return false;
    }

    setSuccess(nameGroup, nameError);
    nameInput.removeAttribute('aria-invalid');
    return true;
  }

  /**
   * Set Error State UI
   */
  function setError(groupEl, errorEl, message) {
    groupEl.classList.add('is-invalid');
    groupEl.classList.remove('is-valid');
    errorEl.textContent = message;
  }

  /**
   * Set Success / Valid State UI
   */
  function setSuccess(groupEl, errorEl) {
    groupEl.classList.remove('is-invalid');
    groupEl.classList.add('is-valid');
    errorEl.textContent = '';
  }

  /**
   * Clear Input States
   */
  function clearInputState(groupEl, errorEl) {
    groupEl.classList.remove('is-invalid', 'is-valid');
    errorEl.textContent = '';
  }

  // Real-time Event Listeners for Input Feedback
  emailInput.addEventListener('input', () => {
    if (emailGroup.classList.contains('is-invalid')) {
      validateEmail();
    }
  });

  emailInput.addEventListener('blur', () => {
    if (emailInput.value.trim() !== '') {
      validateEmail();
    }
  });

  nameInput.addEventListener('input', () => {
    if (nameGroup.classList.contains('is-invalid')) {
      validateName();
    }
  });

  nameInput.addEventListener('blur', () => {
    if (nameInput.value.trim() !== '') {
      validateName();
    }
  });

  // Mock Form Submit Handler
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const isEmailValid = validateEmail();
    const isNameValid = validateName();

    if (!isEmailValid || !isNameValid) {
      // Focus on first invalid field
      if (!isEmailValid) emailInput.focus();
      else if (!isNameValid) nameInput.focus();
      return;
    }

    // Set Loading State UI
    submitBtn.disabled = true;
    btnText.textContent = 'Subscribing...';
    btnSpinner.hidden = false;
    btnArrow.hidden = true;

    // Simulate Network Request Delay (1.2s)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Gather Form Data
    const nameVal = nameInput.value.trim() || 'Friend';
    const emailVal = emailInput.value.trim();
    
    // Update Success State Text
    subscribedName.textContent = nameVal;
    subscribedEmail.textContent = emailVal;

    // Show Success State UI
    form.hidden = true;
    successState.hidden = false;

    // Reset Submit Button State
    submitBtn.disabled = false;
    btnText.textContent = 'Subscribe Now';
    btnSpinner.hidden = true;
    btnArrow.hidden = false;
  });

  // Reset Button Handler
  resetBtn.addEventListener('click', () => {
    form.reset();
    clearInputState(nameGroup, nameError);
    clearInputState(emailGroup, emailError);
    form.hidden = false;
    successState.hidden = true;
    emailInput.focus();
  });

  // Embed View Context Switcher Logic
  switcherBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedView = btn.dataset.view;

      // Active button UI state
      switcherBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Update main container mode class
      mainContent.className = `main-container view-${selectedView}`;

      // Move widget node dynamically to simulate actual page embedding
      if (selectedView === 'sidebar') {
        sidebarTarget.appendChild(widgetCard);
      } else if (selectedView === 'footer') {
        footerWidgetSlot.appendChild(widgetCard);
      } else {
        standaloneTarget.appendChild(widgetCard);
      }
    });
  });
});
