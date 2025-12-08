package com.example.demo;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

// Meine Klasse für die Buchungen in der Datenbank
@Document(collection = "bookings")
public class Booking {
    
    @Id
    private String id;
    
    // Welche Wohnung wurde gebucht?
    private String apartmentName;
    
    private String name; // Name vom Gast
    private String checkIn;
    private String checkOut;
    
    private int adults;
    private int children;
    
    private double totalPrice; // Preis am Ende

    // Leerer Konstruktor (braucht Spring manchmal)
    public Booking() {}

    // Getter und Setter Methoden
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getApartmentName() { return apartmentName; }
    public void setApartmentName(String apartmentName) { this.apartmentName = apartmentName; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCheckIn() { return checkIn; }
    public void setCheckIn(String checkIn) { this.checkIn = checkIn; }

    public String getCheckOut() { return checkOut; }
    public void setCheckOut(String checkOut) { this.checkOut = checkOut; }

    public int getAdults() { return adults; }
    public void setAdults(int adults) { this.adults = adults; }

    public int getChildren() { return children; }
    public void setChildren(int children) { this.children = children; }

    public double getTotalPrice() { return totalPrice; }
    public void setTotalPrice(double totalPrice) { this.totalPrice = totalPrice; }
}