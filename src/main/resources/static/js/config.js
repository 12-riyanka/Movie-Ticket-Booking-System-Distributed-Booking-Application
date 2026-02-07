// API Configuration
const API_BASE_URL = 'http://localhost:8080/api';

const API_ENDPOINTS = {
    // Auth
    LOGIN: `${API_BASE_URL}/auth/login`,
    SIGNUP: `${API_BASE_URL}/auth/signup`,
    
    // Movies
    MOVIES: `${API_BASE_URL}/movies`,
    MOVIE_BY_ID: (id) => `${API_BASE_URL}/movies/${id}`,
    MOVIES_BY_GENRE: (genre) => `${API_BASE_URL}/movies/genre/${genre}`,
    
    // Theaters
    THEATERS: `${API_BASE_URL}/theaters`,
    THEATER_BY_ID: (id) => `${API_BASE_URL}/theaters/${id}`,
    THEATERS_BY_CITY: (city) => `${API_BASE_URL}/theaters/city/${city}`,
    
    // Shows
    SHOWS: `${API_BASE_URL}/shows`,
    SHOW_BY_ID: (id) => `${API_BASE_URL}/shows/${id}`,
    SHOWS_BY_MOVIE: (movieId) => `${API_BASE_URL}/shows/movie/${movieId}`,
    SHOWS_BY_THEATER: (theaterId) => `${API_BASE_URL}/shows/theater/${theaterId}`,
    
    // Bookings
    BOOKINGS: `${API_BASE_URL}/bookings`,
    MY_BOOKINGS: `${API_BASE_URL}/bookings/my-bookings`,
    BOOKING_BY_ID: (id) => `${API_BASE_URL}/bookings/${id}`,
    CANCEL_BOOKING: (id) => `${API_BASE_URL}/bookings/${id}`
};

// Helper function to make API calls
async function apiCall(url, options = {}) {
    const token = localStorage.getItem('token');
    
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    
    try {
        const response = await fetch(url, {
            ...options,
            headers
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Format currency
function formatCurrency(amount) {
    return `₹${amount.toFixed(2)}`;
}

// Format date and time
function formatDateTime(dateTimeString) {
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Format date only
function formatDate(dateTimeString) {
    const date = new Date(dateTimeString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Format time only
function formatTime(dateTimeString) {
    const date = new Date(dateTimeString);
    return date.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit'
    });
}
