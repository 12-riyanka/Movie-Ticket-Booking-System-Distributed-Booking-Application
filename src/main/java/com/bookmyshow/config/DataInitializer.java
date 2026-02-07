package com.bookmyshow.config;

import com.bookmyshow.model.Movie;
import com.bookmyshow.model.Show;
import com.bookmyshow.model.Theater;
import com.bookmyshow.repository.MovieRepository;
import com.bookmyshow.repository.ShowRepository;
import com.bookmyshow.repository.TheaterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final MovieRepository movieRepository;
    private final TheaterRepository theaterRepository;
    private final ShowRepository showRepository;
    
    @Override
    public void run(String... args) {
        System.out.println("\n========== Initializing Sample Data ==========\n");
        
        // Create Movies
        Movie movie1 = new Movie();
        movie1.setTitle("Inception");
        movie1.setDescription("A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.");
        movie1.setGenre("Sci-Fi, Thriller");
        movie1.setLanguage("English");
        movie1.setDuration(148);
        movie1.setRating("PG-13");
        movie1.setReleaseDate("2010-07-16");
        movieRepository.save(movie1);
        System.out.println("✓ Created Movie: " + movie1.getTitle());
        
        Movie movie2 = new Movie();
        movie2.setTitle("The Dark Knight");
        movie2.setDescription("When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.");
        movie2.setGenre("Action, Crime, Drama");
        movie2.setLanguage("English");
        movie2.setDuration(152);
        movie2.setRating("PG-13");
        movie2.setReleaseDate("2008-07-18");
        movieRepository.save(movie2);
        System.out.println("✓ Created Movie: " + movie2.getTitle());
        
        Movie movie3 = new Movie();
        movie3.setTitle("3 Idiots");
        movie3.setDescription("Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend.");
        movie3.setGenre("Comedy, Drama");
        movie3.setLanguage("Hindi");
        movie3.setDuration(170);
        movie3.setRating("PG-13");
        movie3.setReleaseDate("2009-12-25");
        movieRepository.save(movie3);
        System.out.println("✓ Created Movie: " + movie3.getTitle());
        
        // Create Theaters
        Theater theater1 = new Theater();
        theater1.setName("PVR Cinemas");
        theater1.setLocation("Phoenix Mall, Lower Parel");
        theater1.setCity("Mumbai");
        theater1.setTotalSeats(200);
        theaterRepository.save(theater1);
        System.out.println("✓ Created Theater: " + theater1.getName() + " - " + theater1.getCity());
        
        Theater theater2 = new Theater();
        theater2.setName("INOX");
        theater2.setLocation("Select City Walk, Saket");
        theater2.setCity("Delhi");
        theater2.setTotalSeats(150);
        theaterRepository.save(theater2);
        System.out.println("✓ Created Theater: " + theater2.getName() + " - " + theater2.getCity());
        
        Theater theater3 = new Theater();
        theater3.setName("Cinepolis");
        theater3.setLocation("Forum Mall, Koramangala");
        theater3.setCity("Bangalore");
        theater3.setTotalSeats(180);
        theaterRepository.save(theater3);
        System.out.println("✓ Created Theater: " + theater3.getName() + " - " + theater3.getCity());
        
        // Create Shows
        LocalDateTime tomorrow = LocalDateTime.now().plusDays(1);
        
        Show show1 = new Show();
        show1.setMovie(movie1);
        show1.setTheater(theater1);
        show1.setShowTime(tomorrow.withHour(14).withMinute(0));
        show1.setPrice(250.0);
        show1.setAvailableSeats(200);
        showRepository.save(show1);
        System.out.println("✓ Created Show: " + movie1.getTitle() + " at " + theater1.getName());
        
        Show show2 = new Show();
        show2.setMovie(movie1);
        show2.setTheater(theater1);
        show2.setShowTime(tomorrow.withHour(18).withMinute(30));
        show2.setPrice(300.0);
        show2.setAvailableSeats(200);
        showRepository.save(show2);
        System.out.println("✓ Created Show: " + movie1.getTitle() + " at " + theater1.getName());
        
        Show show3 = new Show();
        show3.setMovie(movie2);
        show3.setTheater(theater2);
        show3.setShowTime(tomorrow.withHour(15).withMinute(0));
        show3.setPrice(280.0);
        show3.setAvailableSeats(150);
        showRepository.save(show3);
        System.out.println("✓ Created Show: " + movie2.getTitle() + " at " + theater2.getName());
        
        Show show4 = new Show();
        show4.setMovie(movie3);
        show4.setTheater(theater3);
        show4.setShowTime(tomorrow.withHour(19).withMinute(0));
        show4.setPrice(220.0);
        show4.setAvailableSeats(180);
        showRepository.save(show4);
        System.out.println("✓ Created Show: " + movie3.getTitle() + " at " + theater3.getName());
        
        System.out.println("\n========== Sample Data Initialized Successfully ==========\n");
    }
}
