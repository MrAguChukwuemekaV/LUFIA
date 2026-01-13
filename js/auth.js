document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const closeButtons = document.querySelectorAll('.close');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    // Show Login Modal
    loginBtn.addEventListener('click', function() {
        loginModal.style.display = 'block';
        registerModal.style.display = 'none';
    });
    
    // Show Register Modal
    registerBtn.addEventListener('click', function() {
        registerModal.style.display = 'block';
        loginModal.style.display = 'none';
    });
    
    // Switch to Register from Login
    showRegister.addEventListener('click', function(e) {
        e.preventDefault();
        loginModal.style.display = 'none';
        registerModal.style.display = 'block';
    });
    
    // Switch to Login from Register
    showLogin.addEventListener('click', function(e) {
        e.preventDefault();
        registerModal.style.display = 'none';
        loginModal.style.display = 'block';
    });
    
    // Close Modals
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
        });
    });
    
    // Close when clicking outside modal
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === registerModal) {
            registerModal.style.display = 'none';
        }
    });
    
    // Login Form Submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Here you would typically make an API call to your backend
        console.log('Login attempt with:', email, password);
        
        // Simulate successful login
        alert('Login successful! Redirecting to dashboard...');
        loginModal.style.display = 'none';
        // Redirect to dashboard
        window.location.href = 'pages/dashboard.html';
    });
    
    // Register Form Submission
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirm').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        // Here you would typically make an API call to your backend
        console.log('Registration attempt with:', name, email, password);
        
        // Simulate successful registration
        alert('Registration successful! You can now login.');
        registerModal.style.display = 'none';
        loginModal.style.display = 'block';
    });
});