// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Frontend-only contact form validation.
// Connect this form to a Django endpoint when the backend is ready.
const contactForm = document.querySelector('#contactForm');

if (contactForm) {
  const feedback = document.querySelector('#formFeedback');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    feedback.textContent = '';

    const fields = [
      { input: contactForm.elements.name, message: 'Please enter your name.' },
      { input: contactForm.elements.email, message: 'Please enter a valid email address.' },
      { input: contactForm.elements.message, message: 'Please enter a message.' }
    ];

    let firstInvalid = null;

    fields.forEach(({ input, message }) => {
      const wrapper = input.closest('.form-field');
      const error = wrapper.querySelector('.field-error');
      let errorMessage = '';

      if (!input.value.trim()) {
        errorMessage = message;
      } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
        errorMessage = message;
      }

      wrapper.classList.toggle('has-error', Boolean(errorMessage));
      error.textContent = errorMessage;

      if (errorMessage && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // No data is sent or stored yet; this is a frontend demonstration.
    feedback.textContent = 'Thank you. Your message has been validated.';
    contactForm.reset();
  });

  contactForm.querySelectorAll('input, textarea').forEach((input) => {
    input.addEventListener('input', () => {
      const wrapper = input.closest('.form-field');
      wrapper.classList.remove('has-error');
      wrapper.querySelector('.field-error').textContent = '';
    });
  });
}


document.querySelectorAll('[data-password-toggle]').forEach((button) => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.passwordToggle);
    if (!input) return;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.setAttribute('aria-pressed', String(show));
    button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  });
});
const loginForm = document.querySelector('#loginForm');
if (loginForm) loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalid = null;
  ['identity','password'].forEach((name) => {
    const input = loginForm.elements[name], wrap = input.closest('.auth-field'), error = wrap.querySelector('.auth-error');
    const invalid = !input.value.trim();
    wrap.classList.toggle('invalid', invalid);
    error.textContent = invalid ? (name === 'identity' ? 'Enter your email or mobile number.' : 'Enter your password.') : '';
    if (invalid && !firstInvalid) firstInvalid = input;
  });
  if (firstInvalid) firstInvalid.focus();
  else document.querySelector('#loginFeedback').textContent = 'Your details are ready. Login will be connected when the backend is added.';
});
const signupForm = document.querySelector('#signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = [
      ['fullName','Enter your full name.',v => !!v],
      ['email','Enter a valid email address.',v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)],
      ['mobile','Enter your mobile number.',v => /^[0-9+\-\s]{7,15}$/.test(v)],
      ['password','Use at least 8 characters.',v => v.length >= 8],
      ['confirmPassword','Passwords do not match.',v => v === signupForm.elements.password.value]
    ];
    let firstInvalid = null;
    fields.forEach(([name,message,validate]) => {
      const input = signupForm.elements[name], wrap = input.closest('.auth-field'), error = wrap.querySelector('.auth-error');
      const invalid = !validate(input.value.trim());
      wrap.classList.toggle('invalid',invalid); error.textContent = invalid ? message : '';
      if (invalid && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) firstInvalid.focus();
    else document.querySelector('#signupFeedback').textContent = 'Your details are valid. Account creation will be connected when the backend is added.';
  });
  signupForm.querySelectorAll('input').forEach(input => input.addEventListener('input', () => {
    const wrap = input.closest('.auth-field'); wrap.classList.remove('invalid');
    wrap.querySelector('.auth-error').textContent = '';
    document.querySelector('#signupFeedback').textContent = '';
  }));
}
const forgotPassword = document.querySelector('#forgotPassword');
if (forgotPassword) forgotPassword.addEventListener('click', event => {
  event.preventDefault();
  document.querySelector('#loginFeedback').textContent = 'Password recovery will be available after backend integration.';
});
