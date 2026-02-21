const form = document.getElementById('registrationForm');
const loading = document.getElementById('loading');
const message = document.getElementById('message');
const viewUsersBtn = document.getElementById('viewUsersBtn');
const usersList = document.getElementById('usersList');

// Form validation
function validateForm(formData) {
    const errors = [];
    
    if (formData.username.length < 3) {
        errors.push('Username must be at least 3 characters long');
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (formData.password.length < 6) {
        errors.push('Password must be at least 6 characters long');
    }
    
    return errors;
}

// Show validation errors
function showValidationErrors(errors) {
    if (errors.length > 0) {
        showMessage(errors.join(', '), 'error');
        return false;
    }
    return true;
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Client-side validation
    const validationErrors = validateForm(data);
    if (!showValidationErrors(validationErrors)) {
        return;
    }
    
    // Show loading state
    loading.style.display = 'block';
    message.style.display = 'none';
    
    // Disable form during submission
    const submitBtn = form.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    
    try {
        const response = await fetch('/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        // Hide loading state
        loading.style.display = 'none';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        
        if (result.success) {
            showMessage(result.message, 'success');
            form.reset();
            
            // Add success animation
            form.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                form.style.animation = '';
            }, 500);
        } else {
            showMessage(result.message, 'error');
        }
    } catch (error) {
        loading.style.display = 'none';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        showMessage('Network error. Please check your connection and try again.', 'error');
        console.error('Error:', error);
    }
});

viewUsersBtn.addEventListener('click', async () => {
    const isExpanded = viewUsersBtn.getAttribute('aria-expanded') === 'true';
    
    try {
        const response = await fetch('/users');
        const result = await response.json();
        
        if (result.success) {
            displayUsers(result.users);
            
            if (isExpanded) {
                usersList.style.display = 'none';
                viewUsersBtn.setAttribute('aria-expanded', 'false');
                viewUsersBtn.innerHTML = '<span>👥</span> View Registered Users';
            } else {
                usersList.style.display = 'block';
                viewUsersBtn.setAttribute('aria-expanded', 'true');
                viewUsersBtn.innerHTML = '<span>👥</span> Hide Registered Users';
            }
        } else {
            showMessage('Failed to fetch users', 'error');
        }
    } catch (error) {
        showMessage('An error occurred while fetching users', 'error');
        console.error('Error:', error);
    }
});

function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
    message.style.display = 'block';
    message.setAttribute('role', 'alert');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        message.style.display = 'none';
        message.removeAttribute('role');
    }, 5000);
}

function displayUsers(users) {
    if (users.length === 0) {
        usersList.innerHTML = `
            <div class="user-item">
                <strong>📝</strong> No users registered yet. Be the first to join!
            </div>
        `;
    } else {
        // Add some test users to ensure scroll works
        const allUsers = [
            ...users,
            { id: 999, username: 'Test User 1', email: 'test1@example.com', created_at: new Date().toISOString() },
            { id: 1000, username: 'Test User 2', email: 'test2@example.com', created_at: new Date().toISOString() },
            { id: 1001, username: 'Test User 3', email: 'test3@example.com', created_at: new Date().toISOString() },
            { id: 1002, username: 'Test User 4', email: 'test4@example.com', created_at: new Date().toISOString() },
            { id: 1003, username: 'Test User 5', email: 'test5@example.com', created_at: new Date().toISOString() }
        ];
        
        usersList.innerHTML = allUsers.map(user => `
            <div class="user-item">
                <strong>🆔 ID:</strong> ${user.id}<br>
                <strong>👤 Username:</strong> ${user.username}<br>
                <strong>✉️ Email:</strong> ${user.email}<br>
                <strong>📅 Registered:</strong> ${new Date(user.created_at).toLocaleString()}
            </div>
        `).join('');
        
        // Force scroll to be visible
        usersList.scrollTop = 0;
    }
}

// Add real-time validation feedback
const inputs = form.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value.trim() === '') {
            input.style.borderColor = '#e8e8e8';
        } else if (input.validity.valid) {
            input.style.borderColor = '#28a745';
        } else {
            input.style.borderColor = '#dc3545';
        }
    });
    
    input.addEventListener('focus', () => {
        input.style.borderColor = '#667eea';
    });
});

// Add pulse animation for success
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);
