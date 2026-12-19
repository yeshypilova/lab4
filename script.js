const signupForm = document.getElementById('signup-form');
const emailInput = document.getElementById('email-input');
const formMessage = document.getElementById('form-message');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `form-message form-message--${type}`;
  emailInput.classList.toggle('is-invalid', type === 'error');
  emailInput.setAttribute('aria-invalid', type === 'error' ? 'true' : 'false');
}

if (signupForm && emailInput && formMessage) {
  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (!EMAIL_PATTERN.test(email)) {
      showMessage('Please enter a valid email address', 'error');
      emailInput.focus();
      return;
    }

    showMessage('Thanks! Early access confirmation has been sent.', 'success');
    emailInput.value = '';
  });

  emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('is-invalid')) {
      formMessage.textContent = '';
      formMessage.className = 'form-message';
      emailInput.classList.remove('is-invalid');
      emailInput.removeAttribute('aria-invalid');
    }
  });
}
