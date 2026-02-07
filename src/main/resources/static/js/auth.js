// Authentication functions

async function login(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');
    
    try {
        const response = await apiCall(API_ENDPOINTS.LOGIN, {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        
        // Store token and user info
        localStorage.setItem('token', response.token);
        localStorage.setItem('userId', response.id);
        localStorage.setItem('userEmail', response.email);
        localStorage.setItem('userName', response.name);
        
        // Update UI
        updateAuthUI();
        
        // Show movies page
        showPage('movies');
        loadMovies();
        
        errorDiv.textContent = '';
    } catch (error) {
        errorDiv.textContent = error.message || 'Login failed. Please check your credentials.';
    }
}

async function signup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const phone = document.getElementById('signupPhone').value;
    const password = document.getElementById('signupPassword').value;
    
    const errorDiv = document.getElementById('signupError');
    const successDiv = document.getElementById('signupSuccess');
    
    try {
        const response = await apiCall(API_ENDPOINTS.SIGNUP, {
            method: 'POST',
            body: JSON.stringify({ name, email, phone, password })
        });
        
        successDiv.textContent = 'Registration successful! Redirecting to login...';
        errorDiv.textContent = '';
        
        // Clear form
        document.getElementById('signupName').value = '';
        document.getElementById('signupEmail').value = '';
        document.getElementById('signupPhone').value = '';
        document.getElementById('signupPassword').value = '';
        
        // Redirect to login after 2 seconds
        setTimeout(() => {
            showPage('login');
            successDiv.textContent = '';
        }, 2000);
        
    } catch (error) {
        errorDiv.textContent = error.message || 'Registration failed. Please try again.';
        successDiv.textContent = '';
    }
}

function logout() {
    // Clear storage
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    
    // Update UI
    updateAuthUI();
    
    // Show login page
    showPage('login');
}

function updateAuthUI() {
    const token = localStorage.getItem('token');
    const userName = localStorage.getItem('userName');
    
    const loginLink = document.getElementById('loginLink');
    const signupLink = document.getElementById('signupLink');
    const logoutBtn = document.getElementById('logoutBtn');
    const bookingsLink = document.getElementById('bookingsLink');
    const userGreeting = document.getElementById('userGreeting');
    
    if (token) {
        // User is logged in
        loginLink.style.display = 'none';
        signupLink.style.display = 'none';
        logoutBtn.style.display = 'block';
        bookingsLink.style.display = 'block';
        userGreeting.style.display = 'block';
        userGreeting.textContent = `Hello, ${userName}!`;
    } else {
        // User is logged out
        loginLink.style.display = 'block';
        signupLink.style.display = 'block';
        logoutBtn.style.display = 'none';
        bookingsLink.style.display = 'none';
        userGreeting.style.display = 'none';
    }
}

function isLoggedIn() {
    return !!localStorage.getItem('token');
}

function requireAuth() {
    if (!isLoggedIn()) {
        alert('Please login to continue');
        showPage('login');
        return false;
    }
    return true;
}
