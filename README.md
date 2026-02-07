# BookMyShow - Movie Ticket Booking System

A complete full-stack movie ticket booking application built with **Java Spring Boot** backend and **HTML/CSS/JavaScript** frontend.

## 🎯 Features

### Backend (Spring Boot)
- ✅ **User Authentication** - JWT-based secure authentication
- ✅ **Movie Management** - CRUD operations for movies
- ✅ **Theater Management** - Manage theaters and locations
- ✅ **Show Scheduling** - Create and manage movie shows
- ✅ **Booking System** - Book tickets with seat selection
- ✅ **Transaction Management** - Atomic booking operations
- ✅ **RESTful APIs** - Well-structured REST endpoints

### Frontend (HTML/CSS/JavaScript)
- ✅ **Responsive Design** - Mobile-friendly interface
- ✅ **User Registration & Login** - Secure authentication flow
- ✅ **Movie Browsing** - View all available movies
- ✅ **Show Selection** - Choose shows by theater and time
- ✅ **Seat Booking** - Select seats and confirm bookings
- ✅ **Booking Management** - View and cancel bookings
- ✅ **Real-time Updates** - Dynamic content loading

## 🛠️ Technologies Used

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Security (JWT Authentication)
- Spring Data JPA
- Hibernate
- H2 Database (In-memory)
- Maven
- Lombok

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Fetch API for HTTP requests
- LocalStorage for token management

## 📁 Project Structure

```
book-my-show/
├── src/main/
│   ├── java/com/bookmyshow/
│   │   ├── model/              # JPA Entities
│   │   │   ├── User.java
│   │   │   ├── Movie.java
│   │   │   ├── Theater.java
│   │   │   ├── Show.java
│   │   │   └── Booking.java
│   │   ├── repository/         # Data Access Layer
│   │   ├── service/            # Business Logic
│   │   ├── controller/         # REST Controllers
│   │   ├── security/           # JWT & Security
│   │   ├── config/             # Configuration
│   │   └── dto/                # Data Transfer Objects
│   └── resources/
│       ├── static/             # Frontend Files
│       │   ├── index.html
│       │   ├── css/
│       │   │   └── style.css
│       │   └── js/
│       │       ├── config.js
│       │       ├── auth.js
│       │       ├── movies.js
│       │       ├── theaters.js
│       │       ├── bookings.js
│       │       └── app.js
│       └── application.properties
└── pom.xml
```

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- Any modern web browser

### Installation & Running

1. **Clone or download the project**

2. **Navigate to project directory**
```bash
cd book-my-show
```

3. **Build the project**
```bash
mvn clean install
```

4. **Run the application**
```bash
mvn spring-boot:run
```

5. **Access the application**
- Frontend: http://localhost:8080
- H2 Console: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:bookmyshow`
  - Username: `sa`
  - Password: (leave empty)

## 📊 Database Schema

### Tables
- **users** - User accounts with roles
- **movies** - Movie information
- **theaters** - Theater details
- **shows** - Movie shows with timing
- **bookings** - Ticket bookings
- **user_roles** - User role mappings

## 🔌 API Endpoints

### Authentication (Public)
```
POST /api/auth/signup      - Register new user
POST /api/auth/login       - Login and get JWT token
```

### Movies (Public)
```
GET  /api/movies           - Get all movies
GET  /api/movies/{id}      - Get movie by ID
GET  /api/movies/genre/{genre}     - Filter by genre
GET  /api/movies/language/{lang}   - Filter by language
POST /api/movies           - Create movie
```

### Theaters (Public)
```
GET  /api/theaters         - Get all theaters
GET  /api/theaters/{id}    - Get theater by ID
GET  /api/theaters/city/{city}     - Filter by city
POST /api/theaters         - Create theater
```

### Shows (Public)
```
GET  /api/shows            - Get all shows
GET  /api/shows/{id}       - Get show by ID
GET  /api/shows/movie/{movieId}    - Get shows for movie
POST /api/shows            - Create show
```

### Bookings (Protected - Requires JWT)
```
POST   /api/bookings       - Create new booking
GET    /api/bookings/my-bookings   - Get user's bookings
DELETE /api/bookings/{id}  - Cancel booking
```

## 📝 Sample Data

The application comes pre-loaded with:
- **3 Movies**: Inception, The Dark Knight, 3 Idiots
- **3 Theaters**: PVR Cinemas (Mumbai), INOX (Delhi), Cinepolis (Bangalore)
- **4 Shows**: Various show times for tomorrow

## 🎮 Usage Flow

1. **Sign Up**: Create a new account
2. **Login**: Authenticate with credentials
3. **Browse Movies**: View available movies
4. **Select Movie**: Click on a movie to see details
5. **Choose Show**: Select show time and theater
6. **Book Tickets**: Enter number of seats and seat numbers
7. **Confirm**: Complete the booking
8. **View Bookings**: Check your booking history
9. **Cancel**: Cancel bookings if needed

## 🔐 Security Features

- JWT token-based authentication
- Password encryption with BCrypt
- Protected API endpoints
- CORS configuration
- Session management
- Token expiration handling

## 💡 Key Highlights for Resume

✅ **Full-Stack Development** - Complete end-to-end application  
✅ **RESTful API Design** - Well-structured REST endpoints  
✅ **JWT Authentication** - Secure token-based auth  
✅ **Spring Security** - Role-based access control  
✅ **JPA/Hibernate** - Database operations with relationships  
✅ **Transaction Management** - ACID compliance  
✅ **Responsive UI** - Mobile-friendly design  
✅ **JavaScript ES6+** - Modern JavaScript features  
✅ **Async Programming** - Fetch API and Promises  
✅ **LocalStorage** - Client-side state management  

## 🔧 Configuration

### Switch to MySQL (Optional)

Edit `application.properties`:
```properties
# Comment out H2 configuration
# Uncomment MySQL configuration
spring.datasource.url=jdbc:mysql://localhost:3306/bookmyshow
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=update
```

### Change Port

Edit `application.properties`:
```properties
server.port=9090
```

Update `js/config.js`:
```javascript
const API_BASE_URL = 'http://localhost:9090/api';
```

## 🐛 Troubleshooting

### CORS Issues
- Ensure backend is running on port 8080
- Check CORS configuration in SecurityConfig.java

### JWT Token Issues
- Check token expiration (24 hours by default)
- Verify token is stored in localStorage
- Check Authorization header format

### Database Issues
- H2 console: http://localhost:8080/h2-console
- Check JDBC URL: `jdbc:h2:mem:bookmyshow`

## 📈 Future Enhancements

- Payment gateway integration
- Email notifications
- Advanced seat map UI
- Movie reviews and ratings
- Admin dashboard
- Search and filters
- Movie trailers
- QR code tickets
- Docker deployment

## 📄 License

This project is created for educational and portfolio purposes.

## 👨‍💻 Author

Created as a resume project demonstrating full-stack development skills with Java Spring Boot and modern web technologies.

---

**Perfect for showcasing in interviews for Java Developer, Full-Stack Developer, or Spring Boot Developer positions!**
