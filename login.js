// Initialize default users - Force create for testing
function initializeDefaultUsers() {
    const defaultUsers = [
        {
            id: 'user_default_1',
            name: 'Demo User',
            email: 'demo@keerthivasan.com',
            password: 'demo123',
            createdAt: new Date().toISOString()
        },
        {
            id: 'user_default_2',
            name: 'Test Customer',
            email: 'test@gmail.com',
            password: 'test123',
            createdAt: new Date().toISOString()
        },
        {
            id: 'user_default_3',
            name: 'Keerthivasan Customer',
            email: 'customer@keerthivasan.com',
            password: 'srs2024',
            createdAt: new Date().toISOString()
        }
    ];
    
    // Always create/update default users for testing
    localStorage.setItem('keerthivasan_cashews_users', JSON.stringify(defaultUsers));
    console.log('Default users created/updated:', defaultUsers);
    
    // Also log what's actually stored
    const stored = JSON.parse(localStorage.getItem('keerthivasan_cashews_users') || '[]');
    console.log('Verified stored users:', stored);
}

// Wait for DOM to load before selecting elements
document.addEventListener('DOMContentLoaded', function() {
    // Initialize default users first
    initializeDefaultUsers();
    
    const registerButton = document.getElementById('register');
    const loginButton = document.getElementById('login');
    const container = document.getElementById('container');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // Toggle between login and register
    if (registerButton) {
        registerButton.onclick = function() {
            container.className = 'active';
        }
    }

    if (loginButton) {
        loginButton.onclick = function() {
            container.className = 'close';
        }
    }

    // Handle login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value.trim();

            console.log('=== LOGIN ATTEMPT ===');
            console.log('Email entered:', `"${email}"`);
            console.log('Password entered:', `"${password}"`);

            // Get stored users from localStorage
            const users = JSON.parse(localStorage.getItem('keerthivasan_cashews_users') || '[]');
            console.log('Total stored users:', users.length);
            console.log('Stored users:', users);

            // Check each user individually
            users.forEach((u, index) => {
                console.log(`User ${index + 1}:`, {
                    email: `"${u.email}"`,
                    password: `"${u.password}"`,
                    emailMatch: u.email === email,
                    passwordMatch: u.password === password
                });
            });

            // Find user
            const user = users.find(u => u.email === email && u.password === password);
            console.log('Found user:', user);

            if (user) {
                // Store logged in user
                localStorage.setItem('keerthivasan_cashews_current_user', JSON.stringify(user));

                // Show success message
                alert('Login successful! Welcome ' + user.name);

                // Redirect to main page
                window.location.href = 'customer.html';
            } else {
                alert('Invalid email or password!\\n\\nTry these demo credentials:\\nEmail: demo@keerthivasan.com\\nPassword: demo123');
            }
        });
    }

    // Handle register form submission
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('register-name').value.trim();
            const email = document.getElementById('register-email').value.trim();
            const password = document.getElementById('register-password').value.trim();

            // Get stored users from localStorage
            const users = JSON.parse(localStorage.getItem('keerthivasan_cashews_users') || '[]');

            // Check if user already exists
            const existingUser = users.find(u => u.email === email);

            if (existingUser) {
                alert('User with this email already exists!');
                return;
            }

            // Add new user
            const newUser = {
                id: 'user_' + Date.now(),
                name: name,
                email: email,
                password: password,
                createdAt: new Date().toISOString()
            };

            users.push(newUser);

            // Save to localStorage
            localStorage.setItem('keerthivasan_cashews_users', JSON.stringify(users));

            // Show success message
            alert('Registration successful! Please login.');

            // Switch to login view
            container.className = 'close';

            // Reset form
            registerForm.reset();
        });
    }
});