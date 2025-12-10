package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingRepository repository;
    
    // einfaches passwort für admin
    private static final String ADMIN_KEY = "123";

    // admin: alle buchungen abrufen (hier ist der türsteher)
    @GetMapping
    public ResponseEntity<?> getAllBookings(@RequestHeader(value = "X-Admin-Key", required = false) String key) {
        System.out.println("Admin check mit key: " + key);
        
        // check ob passwort stimmt
        if (!ADMIN_KEY.equals(key)) {
            return ResponseEntity.status(403).body("Falsches Passwort");
        }
        
        return ResponseEntity.ok(repository.findAll());
    }

    // neue buchung anlegen
    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody Booking neu) {
        System.out.println("Neue Buchung: " + neu.getName());

        List<Booking> alleBuchungen = repository.findAll();
        
        // datum konvertieren für vergleich
        LocalDate startNeu = LocalDate.parse(neu.getCheckIn());
        LocalDate endeNeu = LocalDate.parse(neu.getCheckOut());

        // prüfen ob termin frei ist
        for (Booking b : alleBuchungen) {
            // nur gleiche wohnung checken
            if (b.getApartmentName() != null && b.getApartmentName().equals(neu.getApartmentName())) {
                
                LocalDate startAlt = LocalDate.parse(b.getCheckIn());
                LocalDate endeAlt = LocalDate.parse(b.getCheckOut());

                // überschneidungs logik
                if (startNeu.isBefore(endeAlt) && endeNeu.isAfter(startAlt)) {
                    return ResponseEntity.status(409).body("Termin schon weg");
                }
            }
        }

        // alles ok -> speichern
        Booking gespeichert = repository.save(neu);
        return ResponseEntity.ok(gespeichert);
    }

    // buchung löschen 
    @DeleteMapping("/{id}")
    public void deleteBooking(@PathVariable String id) {
        System.out.println("Lösche ID: " + id);
        repository.deleteById(id);
    }
}