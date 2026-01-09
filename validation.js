// validation.js - Form validation functions

// Login Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            if (validateLogin()) {
                // Simulate successful login
                alert('Login successful!');
                window.location.href = 'blog.html';
            }
        });

        // Clear errors on input
        document.getElementById('email').addEventListener('input', function() {
            document.getElementById('emailError').textContent = '';
            this.style.borderColor = '';
        });
        document.getElementById('password').addEventListener('input', function() {
            document.getElementById('passwordError').textContent = '';
            this.style.borderColor = '';
        });
    }
});

function validateLogin() {
    let isValid = true;
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    // Email validation
    if (email.value.trim() === '') {
        emailError.textContent = 'Email is required';
        email.style.borderColor = 'red';
        isValid = false;
    } else if (!email.value.includes('@')) {
        emailError.textContent = 'Email must include @';
        email.style.borderColor = 'red';
        isValid = false;
    }

    // Password validation
    if (password.value.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        password.style.borderColor = 'red';
        isValid = false;
    }

    return isValid;
}

// Registration Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            if (validateRegistration()) {
                document.getElementById('successMessage').textContent = 'Registration successful!';
                // Optionally redirect or reset
            }
        });

        document.getElementById('clearForm').addEventListener('click', function() {
            registerForm.reset();
            // Clear all error messages
            const errors = document.querySelectorAll('.error_message');
            errors.forEach(error => error.textContent = '');
            document.getElementById('successMessage').textContent = '';
            // Reset border colors
            const inputs = registerForm.querySelectorAll('input');
            inputs.forEach(input => input.style.borderColor = '');
        });

        // Clear errors on input for each field
        const fields = ['name', 'username', 'email', 'password', 'confirm_password'];
        fields.forEach(field => {
            document.getElementById(field).addEventListener('input', function() {
                document.getElementById(field + 'Error').textContent = '';
                this.style.borderColor = '';
                document.getElementById('successMessage').textContent = '';
            });
        });
    }
});

function validateRegistration() {
    let isValid = true;
    const name = document.getElementById('name');
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirm_password');

    // Name validation
    if (name.value.trim() === '') {
        document.getElementById('nameError').textContent = 'Full Name is required';
        name.style.borderColor = 'red';
        isValid = false;
    }

    // Username validation
    if (username.value.trim() === '') {
        document.getElementById('usernameError').textContent = 'Username is required';
        username.style.borderColor = 'red';
        isValid = false;
    } else if (username.value.length < 3) {
        document.getElementById('usernameError').textContent = 'Username must be at least 3 characters';
        username.style.borderColor = 'red';
        isValid = false;
    }

    // Email validation
    if (email.value.trim() === '') {
        document.getElementById('emailError').textContent = 'Email is required';
        email.style.borderColor = 'red';
        isValid = false;
    }

    // Password validation
    if (password.value.trim() === '') {
        document.getElementById('passwordError').textContent = 'Password is required';
        password.style.borderColor = 'red';
        isValid = false;
    }

    // Confirm password validation
    if (confirmPassword.value.trim() === '') {
        document.getElementById('confirmPasswordError').textContent = 'Confirm Password is required';
        confirmPassword.style.borderColor = 'red';
        isValid = false;
    } else if (password.value !== confirmPassword.value) {
        document.getElementById('confirmPasswordError').textContent = 'Passwords do not match';
        confirmPassword.style.borderColor = 'red';
        isValid = false;
    }

    return isValid;
}