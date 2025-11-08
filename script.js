// DOM Elements
const form = document.getElementById('registrationForm');
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const termsInput = document.getElementById('terms');
const togglePassword = document.getElementById('togglePassword');
const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
const submitBtn = document.querySelector('.submit-btn');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');

// Toggle password visibility
togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
});

toggleConfirmPassword.addEventListener('click', () => {
    const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    confirmPasswordInput.setAttribute('type', type);
});

// Validation functions
function validateFirstName() {
    const firstName = firstNameInput.value.trim();
    const errorElement = document.getElementById('firstNameError');
    const formGroup = firstNameInput.closest('.form-group');

    if (!firstName) {
        showError(errorElement, formGroup, 'First name is required');
        return false;
    } else if (firstName.length < 2) {
        showError(errorElement, formGroup, 'First name must be at least 2 characters');
        return false;
    } else if (!/^[a-zA-Z\s]+$/.test(firstName)) {
        showError(errorElement, formGroup, 'First name can only contain letters');
        return false;
    } else {
        showSuccess(formGroup, errorElement);
        return true;
    }
}

function validateLastName() {
    const lastName = lastNameInput.value.trim();
    const errorElement = document.getElementById('lastNameError');
    const formGroup = lastNameInput.closest('.form-group');

    if (!lastName) {
        showError(errorElement, formGroup, 'Last name is required');
        return false;
    } else if (lastName.length < 2) {
        showError(errorElement, formGroup, 'Last name must be at least 2 characters');
        return false;
    } else if (!/^[a-zA-Z\s]+$/.test(lastName)) {
        showError(errorElement, formGroup, 'Last name can only contain letters');
        return false;
    } else {
        showSuccess(formGroup, errorElement);
        return true;
    }
}

function validateEmail() {
    const email = emailInput.value.trim();
    const errorElement = document.getElementById('emailError');
    const formGroup = emailInput.closest('.form-group');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
        showError(errorElement, formGroup, 'Email is required');
        return false;
    } else if (!emailRegex.test(email)) {
        showError(errorElement, formGroup, 'Please enter a valid email address');
        return false;
    } else {
        showSuccess(formGroup, errorElement);
        return true;
    }
}

function validatePhone() {
    const phone = phoneInput.value.trim();
    const errorElement = document.getElementById('phoneError');
    const formGroup = phoneInput.closest('.form-group');
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;

    if (!phone) {
        showError(errorElement, formGroup, 'Phone number is required');
        return false;
    } else if (!phoneRegex.test(phone) || phone.replace(/\D/g, '').length < 10) {
        showError(errorElement, formGroup, 'Please enter a valid phone number');
        return false;
    } else {
        showSuccess(formGroup, errorElement);
        return true;
    }
}

function validatePassword() {
    const password = passwordInput.value;
    const errorElement = document.getElementById('passwordError');
    const formGroup = passwordInput.closest('.form-group');

    if (!password) {
        showError(errorElement, formGroup, 'Password is required');
        updatePasswordStrength(0, '');
        return false;
    } else if (password.length < 8) {
        showError(errorElement, formGroup, 'Password must be at least 8 characters');
        updatePasswordStrength(0, '');
        return false;
    } else {
        const strength = calculatePasswordStrength(password);
        updatePasswordStrength(strength.score, strength.text);
        
        if (strength.score < 2) {
            showError(errorElement, formGroup, 'Password is too weak');
            return false;
        } else {
            showSuccess(formGroup, errorElement);
            return true;
        }
    }
}

function validateConfirmPassword() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const errorElement = document.getElementById('confirmPasswordError');
    const formGroup = confirmPasswordInput.closest('.form-group');

    if (!confirmPassword) {
        showError(errorElement, formGroup, 'Please confirm your password');
        return false;
    } else if (password !== confirmPassword) {
        showError(errorElement, formGroup, 'Passwords do not match');
        return false;
    } else {
        showSuccess(formGroup, errorElement);
        return true;
    }
}

function validateTerms() {
    const errorElement = document.getElementById('termsError');
    const formGroup = termsInput.closest('.form-group');

    if (!termsInput.checked) {
        showError(errorElement, formGroup, 'You must agree to the terms and conditions');
        return false;
    } else {
        showSuccess(formGroup, errorElement);
        return true;
    }
}

// Helper functions
function showError(errorElement, formGroup, message) {
    errorElement.textContent = message;
    errorElement.classList.add('show');
    formGroup.classList.remove('success');
    formGroup.classList.add('error');
}

function showSuccess(formGroup, errorElement) {
    errorElement.textContent = '';
    errorElement.classList.remove('show');
    formGroup.classList.remove('error');
    formGroup.classList.add('success');
}

function calculatePasswordStrength(password) {
    let score = 0;
    let feedback = [];

    // Length check
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;

    // Character variety checks
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    // Determine strength level
    let strengthLevel = '';
    if (score <= 2) {
        strengthLevel = 'Weak';
    } else if (score <= 4) {
        strengthLevel = 'Medium';
    } else {
        strengthLevel = 'Strong';
    }

    return {
        score: Math.min(score, 3), // Cap at 3 for display (weak/medium/strong)
        text: strengthLevel
    };
}

function updatePasswordStrength(score, text) {
    strengthFill.className = 'strength-fill';
    strengthText.textContent = text;

    if (score === 0) {
        strengthFill.style.width = '0%';
        strengthText.textContent = '';
    } else if (score === 1) {
        strengthFill.classList.add('weak');
        strengthText.style.color = 'var(--error-color)';
    } else if (score === 2) {
        strengthFill.classList.add('medium');
        strengthText.style.color = 'var(--warning-color)';
    } else {
        strengthFill.classList.add('strong');
        strengthText.style.color = 'var(--success-color)';
    }
}

// Real-time validation
firstNameInput.addEventListener('blur', validateFirstName);
firstNameInput.addEventListener('input', () => {
    if (firstNameInput.closest('.form-group').classList.contains('error')) {
        validateFirstName();
    }
});

lastNameInput.addEventListener('blur', validateLastName);
lastNameInput.addEventListener('input', () => {
    if (lastNameInput.closest('.form-group').classList.contains('error')) {
        validateLastName();
    }
});

emailInput.addEventListener('blur', validateEmail);
emailInput.addEventListener('input', () => {
    if (emailInput.closest('.form-group').classList.contains('error')) {
        validateEmail();
    }
});

phoneInput.addEventListener('blur', validatePhone);
phoneInput.addEventListener('input', () => {
    if (phoneInput.closest('.form-group').classList.contains('error')) {
        validatePhone();
    }
});

passwordInput.addEventListener('blur', validatePassword);
passwordInput.addEventListener('input', () => {
    if (passwordInput.value) {
        const strength = calculatePasswordStrength(passwordInput.value);
        updatePasswordStrength(strength.score, strength.text);
    } else {
        updatePasswordStrength(0, '');
    }
    if (confirmPasswordInput.value) {
        validateConfirmPassword();
    }
    if (passwordInput.closest('.form-group').classList.contains('error')) {
        validatePassword();
    }
});

confirmPasswordInput.addEventListener('blur', validateConfirmPassword);
confirmPasswordInput.addEventListener('input', () => {
    if (confirmPasswordInput.closest('.form-group').classList.contains('error')) {
        validateConfirmPassword();
    }
});

termsInput.addEventListener('change', () => {
    if (termsInput.closest('.form-group').classList.contains('error')) {
        validateTerms();
    }
});

// Form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all fields
    const isFirstNameValid = validateFirstName();
    const isLastNameValid = validateLastName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    const isTermsValid = validateTerms();

    if (!isFirstNameValid || !isLastNameValid || !isEmailValid || 
        !isPhoneValid || !isPasswordValid || !isConfirmPasswordValid || !isTermsValid) {
        // Shake animation for error
        const formWrapper = document.querySelector('.form-wrapper');
        formWrapper.classList.add('shake');
        setTimeout(() => {
            formWrapper.classList.remove('shake');
        }, 500);
        return;
    }

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual API call)
    try {
        const formData = {
            firstName: firstNameInput.value.trim(),
            lastName: lastNameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            password: passwordInput.value
        };

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Success message
        alert(`Registration successful! Welcome, ${formData.firstName} ${formData.lastName}!`);
        
        // Reset form
        form.reset();
        updatePasswordStrength(0, '');
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('success', 'error');
        });
        document.querySelectorAll('.error-message').forEach(error => {
            error.classList.remove('show');
            error.textContent = '';
        });

    } catch (error) {
        alert('Registration failed. Please try again.');
    } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
});

