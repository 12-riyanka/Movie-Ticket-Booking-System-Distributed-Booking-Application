package com.bookmyshow;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class BookMyShowApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(BookMyShowApplication.class, args);
        System.out.println("\n===========================================");
        System.out.println("BookMyShow Application Started Successfully!");
        System.out.println("API: http://localhost:8080");
        System.out.println("H2 Console: http://localhost:8080/h2-console");
        System.out.println("===========================================\n");
    }
}
