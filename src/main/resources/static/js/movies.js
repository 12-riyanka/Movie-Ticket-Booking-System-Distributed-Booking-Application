// Movies functionality

let currentMovieId = null;
let currentShowId = null;
let currentShowPrice = 0;

async function loadMovies() {
    try {
        const movies = await apiCall(API_ENDPOINTS.MOVIES);
        displayMovies(movies);
    } catch (error) {
        console.error('Error loading movies:', error);
        document.getElementById('moviesList').innerHTML = 
            '<div class="empty-state">Failed to load movies. Please try again.</div>';
    }
}

function displayMovies(movies) {
    const moviesList = document.getElementById('moviesList');
    
    if (movies.length === 0) {
        moviesList.innerHTML = '<div class="empty-state">No movies available</div>';
        return;
    }
    
    moviesList.innerHTML = movies.map(movie => `
        <div class="movie-card" onclick="showMovieDetail(${movie.id})">
            <div class="movie-poster">🎬</div>
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p class="genre">${movie.genre} | ${movie.language}</p>
                <p class="rating">⭐ ${movie.rating}</p>
                <p class="duration">${movie.duration} mins</p>
            </div>
        </div>
    `).join('');
}

async function showMovieDetail(movieId) {
    currentMovieId = movieId;
    
    try {
        const movie = await apiCall(API_ENDPOINTS.MOVIE_BY_ID(movieId));
        const shows = await apiCall(API_ENDPOINTS.SHOWS_BY_MOVIE(movieId));
        
        displayMovieDetail(movie, shows);
        showPage('movieDetail');
    } catch (error) {
        console.error('Error loading movie details:', error);
        alert('Failed to load movie details');
    }
}

function displayMovieDetail(movie, shows) {
    const movieDetail = document.getElementById('movieDetail');
    
    movieDetail.innerHTML = `
        <div class="movie-header">
            <div class="movie-poster-large">🎬</div>
            <div class="movie-details">
                <h1>${movie.title}</h1>
                <p class="description">${movie.description}</p>
                <div class="meta">
                    <span>⭐ ${movie.rating}</span>
                    <span>${movie.genre}</span>
                    <span>${movie.language}</span>
                    <span>${movie.duration} mins</span>
                    <span>Released: ${movie.releaseDate}</span>
                </div>
            </div>
        </div>
        
        <h2>Available Shows</h2>
        <div class="shows-list">
            ${shows.length === 0 ? 
                '<div class="empty-state">No shows available for this movie</div>' :
                shows.map(show => `
                    <div class="show-card">
                        <div class="show-info">
                            <h3>${show.theater.name}</h3>
                            <p>${show.theater.location}, ${show.theater.city}</p>
                            <p class="show-time">${formatDateTime(show.showTime)}</p>
                            <p class="price">${formatCurrency(show.price)}</p>
                            <p class="seats">${show.availableSeats} seats available</p>
                        </div>
                        <button class="btn btn-primary" onclick="openBookingModal(${show.id}, ${show.price}, '${movie.title}', '${show.theater.name}', '${show.showTime}', ${show.availableSeats})">
                            Book Now
                        </button>
                    </div>
                `).join('')
            }
        </div>
    `;
}

function openBookingModal(showId, price, movieTitle, theaterName, showTime, availableSeats) {
    if (!requireAuth()) return;
    
    currentShowId = showId;
    currentShowPrice = price;
    
    const bookingDetails = document.getElementById('bookingDetails');
    bookingDetails.innerHTML = `
        <p><strong>Movie:</strong> ${movieTitle}</p>
        <p><strong>Theater:</strong> ${theaterName}</p>
        <p><strong>Show Time:</strong> ${formatDateTime(showTime)}</p>
        <p><strong>Available Seats:</strong> ${availableSeats}</p>
        <p><strong>Price per seat:</strong> ${formatCurrency(price)}</p>
    `;
    
    document.getElementById('numberOfSeats').value = 1;
    document.getElementById('numberOfSeats').max = Math.min(availableSeats, 10);
    document.getElementById('seatNumbers').value = '';
    document.getElementById('bookingError').textContent = '';
    
    updateTotalAmount();
    
    document.getElementById('bookingModal').style.display = 'flex';
}

function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

function updateTotalAmount() {
    const numberOfSeats = parseInt(document.getElementById('numberOfSeats').value) || 0;
    const total = numberOfSeats * currentShowPrice;
    document.getElementById('totalAmount').textContent = `Total: ${formatCurrency(total)}`;
}

// Update total when seats change
document.addEventListener('DOMContentLoaded', () => {
    const numberOfSeatsInput = document.getElementById('numberOfSeats');
    if (numberOfSeatsInput) {
        numberOfSeatsInput.addEventListener('input', updateTotalAmount);
    }
});

async function confirmBooking(event) {
    event.preventDefault();
    
    const numberOfSeats = parseInt(document.getElementById('numberOfSeats').value);
    const seatNumbers = document.getElementById('seatNumbers').value.trim();
    const errorDiv = document.getElementById('bookingError');
    
    if (!seatNumbers) {
        errorDiv.textContent = 'Please enter seat numbers';
        return;
    }
    
    try {
        const booking = await apiCall(API_ENDPOINTS.BOOKINGS, {
            method: 'POST',
            body: JSON.stringify({
                showId: currentShowId,
                numberOfSeats: numberOfSeats,
                seatNumbers: seatNumbers
            })
        });
        
        closeBookingModal();
        alert('Booking confirmed successfully!');
        showPage('bookings');
        loadBookings();
        
    } catch (error) {
        errorDiv.textContent = error.message || 'Booking failed. Please try again.';
    }
}
