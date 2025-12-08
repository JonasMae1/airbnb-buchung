// Meine Wohnungen als Liste
const wohnungen = [
    { id: 1, name: "City Apartment", price: 75, max: 2, img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600", desc: "Modernes Apartment im Herzen der Stadt." },
    { id: 2, name: "Haus am See", price: 140, max: 6, img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600", desc: "Entspannter Rückzugsort direkt am See." },
    { id: 3, name: "Berghütte", price: 90, max: 4, img: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600", desc: "Gemütliche Hütte mit Alpenblick." },
    { id: 4, name: "Luxus Villa", price: 350, max: 8, img: "https://images.unsplash.com/photo-1613977257377-23b737b6b0e5?w=600", desc: "Elegante Villa mit Pool & Sauna." },
    { id: 5, name: "WG Zimmer", price: 35, max: 1, img: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=600", desc: "Preiswertes Zimmer für Studierende." }
];

// Hier merke ich mir, was gerade ausgewählt ist
let aktuelleWohnung = null;
let gäste = { erwachsene: 1, kinder: 0 };

// --- 1. Startseite aufbauen ---
const grid = document.getElementById('grid');

// Schleife durch alle Wohnungen
wohnungen.forEach(w => {
    // HTML für die Karte zusammenbauen
    const karte = `
        <div class="card" onclick="wohnungAuswaehlen(${w.id})">
            <img src="${w.img}">
            <div class="card-content">
                <h3>${w.name}</h3>
                <p>${w.desc}</p>
                <div style="margin-top: 10px;">
                    <span>👤 Max. ${w.max}</span>
                    <span class="price-tag">${w.price} €</span>
                </div>
            </div>
        </div>
    `;
    grid.innerHTML += karte;
});

// 2.Funktionen

// Wird aufgerufen, wenn man auf eine Wohnung klickt
function wohnungAuswaehlen(id) {
    console.log("Wohnung ausgewählt: " + id);
    
    // Die richtige Wohnung aus der Liste suchen
    aktuelleWohnung = wohnungen.find(w => w.id === id);
    
    // Ansichten tauschen
    document.getElementById('view-list').classList.add('hidden');
    document.getElementById('view-booking').classList.remove('hidden');

    // Texte im Formular anpassen
    document.getElementById('detail-title').innerText = aktuelleWohnung.name;
    document.getElementById('detail-desc').innerText = aktuelleWohnung.desc;
    document.getElementById('detail-img').src = aktuelleWohnung.img;
    document.getElementById('detail-price').innerText = aktuelleWohnung.price;
    document.getElementById('detail-max').innerText = aktuelleWohnung.max;

    // Alles zurücksetzen
    gäste = { erwachsene: 1, kinder: 0 };
    updateAnzeige();
    preisBerechnen();
}

// Zurück zur Liste
function showList() {
    document.getElementById('view-booking').classList.add('hidden');
    document.getElementById('view-list').classList.remove('hidden');
}

// Plus/Minus Buttons Logik
function updateCount(typ, anzahl) {
    let neu = 0;
    
    if (typ === 'adults') {
        neu = gäste.erwachsene + anzahl;
        if (neu < 1) return; // Mindestens 1 Erwachsener
        gäste.erwachsene = neu;
    } else {
        neu = gäste.kinder + anzahl;
        if (neu < 0) return; // Keine negativen Kinder
        gäste.kinder = neu;
    }

    // Prüfen ob es zu viele Leute sind
    const gesamt = gäste.erwachsene + gäste.kinder;
    const warnung = document.getElementById('limit-msg');
    
    if (gesamt > aktuelleWohnung.max) {
        warnung.style.display = 'block';
        // Rückgängig machen wenn zu voll
        if (typ === 'adults') gäste.erwachsene -= anzahl;
        else gäste.kinder -= anzahl;
        return;
    }
    warnung.style.display = 'none';

    updateAnzeige();
}

function updateAnzeige() {
    document.getElementById('count-adults').innerText = gäste.erwachsene;
    document.getElementById('count-children').innerText = gäste.kinder;
    document.getElementById('total-guests').innerText = gäste.erwachsene + gäste.kinder;
}

// Preis ausrechnen wenn Datum geändert wird
function preisBerechnen() {
    const start = new Date(document.getElementById('checkin').value);
    const ende = new Date(document.getElementById('checkout').value);
    const rechnerBox = document.getElementById('calculator');

    // Nur rechnen wenn beide Daten da sind und Ende nach Start ist
    if (start && ende && ende > start) {
        const diffZeit = Math.abs(ende - start);
        const tage = Math.ceil(diffZeit / (1000 * 60 * 60 * 24)); 
        
        const gesamtPreis = tage * aktuelleWohnung.price;

        // Anzeigen
        document.getElementById('calc-nights').innerText = tage;
        document.getElementById('calc-single').innerText = aktuelleWohnung.price;
        document.getElementById('calc-total').innerText = gesamtPreis;
        
        // Speichern für späteres Senden
        document.getElementById('bookingForm').dataset.total = gesamtPreis;
        
        rechnerBox.style.display = 'block';
    } else {
        rechnerBox.style.display = 'none';
    }
}

// Event Listener damit beim Datum-Ändern gerechnet wird
document.getElementById('checkin').addEventListener('change', preisBerechnen);
document.getElementById('checkout').addEventListener('change', preisBerechnen);

//  3. Absenden an den Server 
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Nicht neu laden
    
    const btn = document.getElementById('submitBtn');
    const payLink = document.getElementById('payLink');

    // Datenpaket schnüren
    const datenPaket = {
        apartmentName: aktuelleWohnung.name,
        name: document.getElementById('bookerName').value,
        checkIn: document.getElementById('checkin').value,
        checkOut: document.getElementById('checkout').value,
        adults: gäste.erwachsene,
        children: gäste.kinder,
        totalPrice: parseFloat(this.dataset.total || 0)
    };

    console.log("Sende Daten:", datenPaket);
    btn.innerText = "Moment...";

    // An Java Backend schicken
    fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datenPaket)
    })
    .then(antwort => {
        if(antwort.ok) {
            console.log("Erfolg!");
            
            // UI anpassen (Button weg, Bezahlen da)
            btn.style.display = 'none';
            payLink.classList.remove('hidden');
            
            const methode = document.getElementById('paymentMethod').value;
            
            // Link anpassen je nach Auswahl
            if(methode === 'paypal') {
                payLink.innerText = "Weiter zu PayPal";
                payLink.href = "https://www.paypal.com";
                payLink.style.backgroundColor = "#0070ba";
                payLink.style.color = "white";
            } else if (methode === 'klarna') {
                payLink.innerText = "Mit Klarna bezahlen";
                payLink.href = "https://www.klarna.com";
                payLink.style.backgroundColor = "#ffb3c7"; 
                payLink.style.color = "black";
            } else {
                payLink.innerText = "Kartenzahlung";
                payLink.href = "https://www.visa.de";
                payLink.style.backgroundColor = "#333";
                payLink.style.color = "white";
            }

        } else {
            if (antwort.status === 409) {
                alert("Achtung: Der Termin ist leider schon vergeben.");
            } else {
                alert("Fehler beim Speichern.");
            }
            btn.innerText = "Nochmal versuchen";
        }
    })
    .catch(fehler => {
        console.error(fehler);
        alert("Netzwerkfehler - Server an?");
        btn.innerText = "Nochmal versuchen";
    });
});