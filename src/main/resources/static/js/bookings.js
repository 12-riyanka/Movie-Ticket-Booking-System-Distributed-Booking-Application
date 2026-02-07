// Bookings functionality

async function loadBookings() {
    if (!requireAuth()) return;
    
    try {
        const bookings = await apiCall(API_ENDPOINTS.MY_BOOKINGS);
        displayBookings(bookings);
    } catch (error) {
        console.error('Error loading bookings:', error);
        document.getElementById('bookingsList').innerHTML = 
            '<div class="empty-state">Failed to load bookings. Please try again.</div>';
    }
}

function displayBookings(bookings) {
    const bookingsList = document.getElementById('bookingsList');
    
    if (bookings.length === 0) {
        bookingsList.innerHTML = '<div class="empty-state">No bookings yet. Start booking your favorite movies!</div>';
        return;
    }
    
    bookingsList.innerHTML = bookings.map(booking => `
        <div class="booking-card ${booking.status === 'CANCELLED' ? 'cancelled' : ''}">
            <div class="booking-header">
                <h3>${booking.show.movie.title}</h3>
                <span class="status ${booking.status.toLowerCase()}">${booking.status}</span>
            </div>
            <div class="booking-details">
                <p><strong>Theater:</strong> ${booking.show.theater.name}</p>
                <p><strong>Location:</strong> ${booking.show.theater.location}, ${booking.show.theater.city}</p>
                <p><strong>Show Time:</strong> ${formatDateTime(booking.show.showTime)}</p>
                <p><strong>Seats:</strong> ${booking.seatNumbers} (${booking.numberOfSeats} seats)</p>
                <p><strong>Booking Time:</strong> ${formatDateTime(booking.bookingTime)}</p>
                <p class="amount"><strong>Total Amount:</strong> ${formatCurrency(booking.totalAmount)}</p>
            </div>
            ${booking.status === 'CONFIRMED' ? 
                `<button class="btn btn-secondary" onclick="cancelBooking(${booking.id})">Cancel Booking</button>` : 
                ''
            }
        </div>
    `).join('');
}

async function cancelBooking(bookingId) {
    if (!confirm('Are you sure you want to cancel this booking?')) {
        return;
    }
    
    try {
        await apiCall(API_ENDPOINTS.CANCEL_BOOKING(bookingId), {
            method: 'DELETE'
        });
        
        alert('Booking cancelled successfully');
        loadBookings();
        
    } catch (error) {
        alert('Failed to cancel booking: ' + error.message);
    }
}
