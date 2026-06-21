const SUPABASE_URL = 'https://jcvtxaaaeyhdyfoqwymn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpjdnR4YWFhZXloZHlmb3F3eW1uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5OTkwMjUsImV4cCI6MjA5NzU3NTAyNX0.zwTWi-iWklW5joMD0lIbZhbfcSb7bHIAMoiRJX-vxAE';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function showError(message) {
  alert(message);
}

function handleRegister() {
  const registerForm = document.getElementById('register-form');
  if (!registerForm) return;

  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('name-input').value.trim();
    const email = document.getElementById('email-input').value.trim();
    const password = document.getElementById('password-input').value;
    const confirmPassword = document.getElementById('confirm-password-input').value;

    if (!name || !email || !password || !confirmPassword) {
      showError('Vui lòng điền đầy đủ thông tin.');
      return;
    }

    if (password !== confirmPassword) {
      showError('Mật khẩu và xác nhận mật khẩu không khớp.');
      return;
    }

    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
    }, {
      data: {
        full_name: name,
      },
    });

    if (error) {
      showError(error.message);
      return;
    }

    alert('Đăng ký thành công! Vui lòng kiểm tra email để xác nhận (nếu bật xác minh).');
    window.location.href = 'login.html';
  });
}

function handleLogin() {
  const loginForm = document.getElementById('login-form');
  if (!loginForm) return;

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email-input').value.trim();
    const password = document.getElementById('password-input').value;

    if (!email || !password) {
      showError('Vui lòng nhập email và mật khẩu.');
      return;
    }

    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      showError(error.message);
      return;
    }

    window.location.href = 'index.html';
  });
}

function initAuth() {
  handleRegister();
  handleLogin();
}

document.addEventListener('DOMContentLoaded', initAuth);
