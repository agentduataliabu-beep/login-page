document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const passwordToggle = document.getElementById('passwordToggle');
    const formMessage = document.getElementById('form-message');

    // Password visibility toggle
    passwordToggle.addEventListener('click', (e) => {
        e.preventDefault();
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        passwordToggle.setAttribute('aria-pressed', !isPassword);
        passwordToggle.innerHTML = isPassword
            ? '<i class="fas fa-eye-slash"></i>'
            : '<i class="fas fa-eye"></i>';
    });

    // Restore username from localStorage if "Remember me" was previously checked
    window.addEventListener('load', () => {
        const savedUsername = localStorage.getItem('mining_login_username');
        if (savedUsername) {
            usernameInput.value = savedUsername;
            rememberMeCheckbox.checked = true;
        }
    });

    // Form validation and submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Reset messages
        formMessage.classList.remove('success', 'error');
        formMessage.textContent = '';

        // Validate form
        const isValid = validateForm();

        if (isValid) {
            handleFormSubmission();
        }
    });

    // Real-time validation
    usernameInput.addEventListener('blur', validateUsername);
    usernameInput.addEventListener('input', () => {
        if (usernameInput.value.trim()) {
            validateUsername();
        }
    });

    passwordInput.addEventListener('blur', validatePassword);
    passwordInput.addEventListener('input', () => {
        if (passwordInput.value.trim()) {
            validatePassword();
        }
    });

    // Validation Functions
    function validateForm() {
        const usernameValid = validateUsername();
        const passwordValid = validatePassword();
        return usernameValid && passwordValid;
    }

    function validateUsername() {
        const username = usernameInput.value.trim();
        const errorElement = document.getElementById('username-error');
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username);
        const isValidUsername = /^[a-zA-Z0-9_-]{3,}$/.test(username);

        if (!username) {
            setError(usernameInput, errorElement, 'Username or email is required');
            return false;
        }

        if (!isEmail && !isValidUsername) {
            setError(
                usernameInput,
                errorElement,
                'Please enter a valid email or username (3+ characters, alphanumeric)'
            );
            return false;
        }

        clearError(usernameInput, errorElement);
        return true;
    }

    function validatePassword() {
        const password = passwordInput.value;
        const errorElement = document.getElementById('password-error');

        if (!password) {
            setError(passwordInput, errorElement, 'Password is required');
            return false;
        }

        if (password.length < 6) {
            setError(passwordInput, errorElement, 'Password must be at least 6 characters');
            return false;
        }

        clearError(passwordInput, errorElement);
        return true;
    }

    function setError(input, errorElement, message) {
        input.setAttribute('aria-invalid', 'true');
        errorElement.textContent = message;
        input.classList.add('invalid');
    }

    function clearError(input, errorElement) {
        input.setAttribute('aria-invalid', 'false');
        errorElement.textContent = '';
        input.classList.remove('invalid');
    }

    // Form submission handler
    function handleFormSubmission() {
        // Save username if "Remember me" is checked
        if (rememberMeCheckbox.checked) {
            localStorage.setItem('mining_login_username', usernameInput.value.trim());
        } else {
            localStorage.removeItem('mining_login_username');
        }

        // Show loading state
        const submitButton = loginForm.querySelector('.submit-button');
        const originalText = submitButton.innerHTML;
        submitButton.disabled = true;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';

        // Simulate API call (Replace with actual backend integration)
        setTimeout(() => {
            // In a real application, you would send credentials to your backend
            // Example:
            // fetch('/api/login', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({
            //         username: usernameInput.value.trim(),
            //         password: passwordInput.value,
            //         rememberMe: rememberMeCheckbox.checked
            //     })
            // })
            // .then(response => response.json())
            // .then(data => {
            //     if (data.success) {
            //         // Handle successful login
            //     } else {
            //         // Handle login error
            //     }
            // })

            // Success message (for demonstration)
            displayMessage(
                'success',
                '✓ Login successful! Redirecting to dashboard...'
            );

            // Reset button state
            submitButton.disabled = false;
            submitButton.innerHTML = originalText;

            // Simulate redirect
            setTimeout(() => {
                // window.location.href = '/dashboard';
                console.log('Redirecting to dashboard...');
                console.log('User credentials (demo):', {
                    username: usernameInput.value.trim(),
                    rememberMe: rememberMeCheckbox.checked
                });
            }, 2000);
        }, 1500);
    }

    function displayMessage(type, message) {
        formMessage.classList.add(type);
        formMessage.textContent = message;
    }

    // Keyboard accessibility
    document.addEventListener('keydown', (e) => {
        // Focus form on Alt+L
        if (e.altKey && e.key.toLowerCase() === 'l') {
            e.preventDefault();
            usernameInput.focus();
        }
    });

    // Prevent form submission on Enter in non-textarea fields
    [usernameInput, passwordInput].forEach((input) => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.target === passwordInput) {
                loginForm.dispatchEvent(new Event('submit'));
            }
        });
    });
});
