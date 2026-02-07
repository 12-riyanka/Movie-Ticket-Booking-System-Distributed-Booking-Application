// Theaters functionality

async function loadTheaters() {
    try {
        const theaters = await apiCall(API_ENDPOINTS.THEATERS);
        displayTheaters(theaters);
    } catch (error) {
        console.error('Error loading theaters:', error);
        document.getElementById('theatersList').innerHTML = 
            '<div class="empty-state">Failed to load theaters. Please try again.</div>';
    }
}

function displayTheaters(theaters) {
    const theatersList = document.getElementById('theatersList');
    
    if (theaters.length === 0) {
        theatersList.innerHTML = '<div class="empty-state">No theaters available</div>';
        return;
    }
    
    theatersList.innerHTML = theaters.map(theater => `
        <div class="theater-card">
            <div class="theater-icon">🎭</div>
            <div class="theater-info">
                <h3>${theater.name}</h3>
                <p>${theater.location}</p>
                <p class="city">📍 ${theater.city}</p>
                <p class="seats">${theater.totalSeats} seats</p>
            </div>
        </div>
    `).join('');
}
