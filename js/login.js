document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      
      // Simulate auth
      localStorage.setItem('user', JSON.stringify({ email: email, role: 'customer' }));
      alert('Login successful! Redirecting to dashboard...');
      window.location.href = 'dashboard.html';
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pass = document.getElementById('password').value;
      const confirmPass = document.getElementById('confirmPassword').value;
      const role = document.getElementById('userType').value;
      const name = document.getElementById('name').value;

      if (pass !== confirmPass) {
        alert("Passwords do not match!");
        return;
      }

      // Simulate registration
      localStorage.setItem('user', JSON.stringify({ name: name, role: role }));
      alert('Registration successful! Redirecting...');
      
      if (role === 'farmer') {
        window.location.href = 'farmer-dashboard.html';
      } else {
        window.location.href = 'dashboard.html';
      }
    });

    // Handle URL params to pre-select role
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get('type');
    if (type === 'farmer') {
      document.getElementById('userType').value = 'farmer';
    }
  }
});
