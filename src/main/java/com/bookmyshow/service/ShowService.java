package com.bookmyshow.service;

import com.bookmyshow.model.Movie;
import com.bookmyshow.model.Show;
import com.bookmyshow.model.Theater;
import com.bookmyshow.repository.ShowRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ShowService {
    
    private final ShowRepository showRepository;
    private final MovieService movieService;
    private final TheaterService theaterService;
    
    public List<Show> getAllShows() {
        return showRepository.findAll();
    }
    
    public Show getShowById(Long id) {
        return showRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Show not found with id: " + id));
    }
    
    public Show createShow(Show show) {
        // Validate movie and theater exist
        Movie movie = movieService.getMovieById(show.getMovie().getId());
        Theater theater = theaterService.getTheaterById(show.getTheater().getId());
        
        show.setMovie(movie);
        show.setTheater(theater);
        
        // Set available seats to theater capacity if not specified
        if (show.getAvailableSeats() == null) {
            show.setAvailableSeats(theater.getTotalSeats());
        }
        
        return showRepository.save(show);
    }
    
    public Show updateShow(Long id, Show showDetails) {
        Show show = getShowById(id);
        show.setShowTime(showDetails.getShowTime());
        show.setPrice(showDetails.getPrice());
        show.setAvailableSeats(showDetails.getAvailableSeats());
        return showRepository.save(show);
    }
    
    public void deleteShow(Long id) {
        Show show = getShowById(id);
        showRepository.delete(show);
    }
    
    public List<Show> getShowsByMovie(Long movieId) {
        return showRepository.findByMovieId(movieId);
    }
    
    public List<Show> getShowsByTheater(Long theaterId) {
        return showRepository.findByTheaterId(theaterId);
    }
    
    public List<Show> getShowsBetweenDates(LocalDateTime start, LocalDateTime end) {
        return showRepository.findByShowTimeBetween(start, end);
    }
}
