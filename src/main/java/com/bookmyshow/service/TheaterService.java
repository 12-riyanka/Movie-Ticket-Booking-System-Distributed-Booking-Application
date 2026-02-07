package com.bookmyshow.service;

import com.bookmyshow.model.Theater;
import com.bookmyshow.repository.TheaterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class TheaterService {
    
    private final TheaterRepository theaterRepository;
    
    public List<Theater> getAllTheaters() {
        return theaterRepository.findAll();
    }
    
    public Theater getTheaterById(Long id) {
        return theaterRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Theater not found with id: " + id));
    }
    
    public Theater createTheater(Theater theater) {
        return theaterRepository.save(theater);
    }
    
    public Theater updateTheater(Long id, Theater theaterDetails) {
        Theater theater = getTheaterById(id);
        theater.setName(theaterDetails.getName());
        theater.setLocation(theaterDetails.getLocation());
        theater.setCity(theaterDetails.getCity());
        theater.setTotalSeats(theaterDetails.getTotalSeats());
        return theaterRepository.save(theater);
    }
    
    public void deleteTheater(Long id) {
        Theater theater = getTheaterById(id);
        theaterRepository.delete(theater);
    }
    
    public List<Theater> getTheatersByCity(String city) {
        return theaterRepository.findByCityContainingIgnoreCase(city);
    }
    
    public List<Theater> searchTheaters(String name) {
        return theaterRepository.findByNameContainingIgnoreCase(name);
    }
}
