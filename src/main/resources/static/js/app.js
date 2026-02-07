// Main application logic

// Page navigation
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');
    
    // Show selected page
    const pageMap = {
        'login': 'loginPage',
        'signup': 'signupPage',
        'movies': 'moviesPage',
        'movieDetail': 'movieDetailPage',
        'theaters': 'theatersPage',
        'bookings': 'bookingsPage'
    };
    
    const pageId = pageMap[pageName];
    if (pageId) {
        document.getElementById(pageId).style.display = 'block';
    }
    
    // Load data for specific pages
    switch(pageName) {
        case 'movies':
            loadMovies();
            break;
        case 'theaters':
            loadTheaters();
            break;
        case 'bookings':
            if (requireAuth()) {
                loadBookings();
            }
            break;
    }
}

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
    // Update auth UI
    updateAuthUI();
    
    // Show movies page by default
    showPage('movies');
    
    // Close modal when clicking outside
    window.onclick = function(event) {
        const modal = document.getElementById('bookingModal');
        if (event.target === modal) {
            closeBookingModal();
        }
    };
});

// Handle browser back button
window.addEventListener('popstate', () => {
    showPage('movies');
});
