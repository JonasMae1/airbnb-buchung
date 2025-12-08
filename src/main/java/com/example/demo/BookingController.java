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

    // Gibt alle Buchungen zurück (für die Admin Seite)
    @GetMapping
    public List<Booking> getAllBookings() {
        System.out.println("Jemand ruft die Liste aller Buchungen ab...");
        return repository.findAll();
    }

    // Hier kommt eine neue Buchung rein
    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody Booking neu) {
        System.out.println("Versuche neue Buchung zu speichern: " + neu.getName());

        // Erstmal alle holen zum Prüfen
        List<Booking> alleBuchungen = repository.findAll();

        // Datum umwandeln zum Vergleichen
        LocalDate startNeu = LocalDate.parse(neu.getCheckIn());
        LocalDate endeNeu = LocalDate.parse(neu.getCheckOut());

        for (Booking b : alleBuchungen) {
            // Checken ob es die gleiche Wohnung ist
            if (b.getApartmentName() != null && b.getApartmentName().equals(neu.getApartmentName())) {
                
                LocalDate startAlt = LocalDate.parse(b.getCheckIn());
                LocalDate endeAlt = LocalDate.parse(b.getCheckOut());

                // Prüfung ob sich die Zeiten überschneiden
                if (startNeu.isBefore(endeAlt) && endeNeu.isAfter(startAlt)) {
                    System.out.println("Fehler: Termin ist schon belegt!");
                    return ResponseEntity.status(409).body("Leider schon belegt.");
                }
            }
        }

        // Wenn wir hier sind, ist alles frei
        Booking gespeichert = repository.save(neu);
        System.out.println("Erfolgreich gespeichert mit ID: " + gespeichert.getId());
        return ResponseEntity.ok(gespeichert);
    }

    // Löschen einer Buchung über die ID
    @DeleteMapping("/{id}")
    public void deleteBooking(@PathVariable String id) {
        System.out.println("Lösche Buchung mit ID: " + id);
        repository.deleteById(id);
    }
}