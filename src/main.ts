const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <main class="login-card">
    <!-- Left Section: Email, Password, Login Button -->
    <section class="form-panel">
      <div class="brand-header stagger-1">
        <div class="brand-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
          </svg>
        </div>
        <span class="brand-name">ShortLink</span>
      </div>

      <div class="stagger-1">
        <h1 class="form-title">Welcome back</h1>
        <p class="form-subtitle">Sign in to manage and track your short URLs</p>
      </div>

      <form id="loginForm" class="login-form" novalidate>
        <div id="statusMessage" class="status-message" role="alert"></div>

        <div class="input-group stagger-2">
          <label for="emailInput">Email</label>
          <div class="input-wrapper">
            <input
              id="emailInput"
              class="input-field"
              type="email"
              placeholder="name@company.com"
              autocomplete="email"
              required
            />
          </div>
        </div>

        <div class="input-group stagger-3">
          <label for="passwordInput">Password</label>
          <div class="input-wrapper">
            <input
              id="passwordInput"
              class="input-field"
              type="password"
              placeholder="Enter your password"
              autocomplete="current-password"
              required
            />
            <button
              type="button"
              id="togglePasswordBtn"
              class="toggle-password"
              aria-label="Toggle password visibility"
            >
              <svg id="eyeIcon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="button-container stagger-4">
          <button type="submit" id="loginBtn" class="btn-login">
            Login
          </button>
        </div>
      </form>
    </section>

    <!-- Right Section: Branded Crosshatch Image Panel -->
    <aside class="visual-panel" aria-hidden="true">
      <div class="visual-inner">
        <div class="crosshatch-overlay"></div>

        <div class="visual-content">
          <div class="link-preview-box">
            <span class="link-preview-label">Original URL</span>
            <p class="link-preview-url">https://enterprise.example.com/q4/campaign-analytics</p>
          </div>

          <div class="connector-line">
            <span class="connector-dot"></span>
          </div>

          <div class="link-preview-box">
            <span class="link-preview-label">Shortened Link</span>
            <div class="link-preview-short">
              <span>short.link/q4-report</span>
              <span class="badge-active">Active</span>
            </div>
          </div>
        </div>

        <div class="visual-caption">
          <h2>Shorten. Share. Analyze.</h2>
          <p>Fast, reliable link management built for modern teams.</p>
        </div>
      </div>
    </aside>
  </main>
`;

const form = document.querySelector<HTMLFormElement>('#loginForm')!;
const emailInput = document.querySelector<HTMLInputElement>('#emailInput')!;
const passwordInput = document.querySelector<HTMLInputElement>('#passwordInput')!;
const togglePasswordBtn = document.querySelector<HTMLButtonElement>('#togglePasswordBtn')!;
const loginBtn = document.querySelector<HTMLButtonElement>('#loginBtn')!;
const statusMessage = document.querySelector<HTMLDivElement>('#statusMessage')!;

// Toggle password visibility
togglePasswordBtn.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
});

function showStatus(message: string, type: 'error' | 'success'): void {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
}

function clearErrors(): void {
  emailInput.classList.remove('has-error', 'shake');
  passwordInput.classList.remove('has-error', 'shake');
  statusMessage.className = 'status-message';
}

form.addEventListener('submit', (e: Event) => {
  e.preventDefault();
  clearErrors();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailInput.classList.add('has-error', 'shake');
    showStatus('Please enter a valid email address.', 'error');
    emailInput.focus();
    return;
  }

  if (!password || password.length < 6) {
    passwordInput.classList.add('has-error', 'shake');
    showStatus('Password must be at least 6 characters.', 'error');
    passwordInput.focus();
    return;
  }

  // Loading state
  loginBtn.disabled = true;
  loginBtn.textContent = 'Signing in...';

  // Replace this timeout with your actual backend API call
  setTimeout(() => {
    loginBtn.classList.add('is-success');
    loginBtn.textContent = 'Success';
    showStatus(`Signed in as ${email}. Redirecting to dashboard...`, 'success');

    setTimeout(() => {
      loginBtn.disabled = false;
      loginBtn.classList.remove('is-success');
      loginBtn.textContent = 'Login';
    }, 1500);
  }, 800);
});