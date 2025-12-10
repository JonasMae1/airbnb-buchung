// passwort check vor dem start
const passwort = prompt("Bitte Admin-Passwort eingeben:");

// direkt liste laden
datenLaden();

function datenLaden() {
    console.log("hole daten...");

    fetch('/api/bookings', {
        // auth header setzen
        headers: { 'X-Admin-Key': passwort }
    })
    .then(res => {
        // 403 fehler abfangen
        if (res.status === 403) {
            document.getElementById('loading').innerText = "Zugriff verweigert (Falsches Passwort)";
            throw new Error("403 Forbidden");
        }
        return res.json();
    })
    .then(daten => {
        const liste = document.getElementById('list');
        const loading = document.getElementById('loading');
        
        // ui reset
        loading.style.display = 'none';
        liste.innerHTML = ''; 

        // check ob daten da sind
        if(daten.length === 0) {
            liste.innerHTML = '<tr><td colspan="6" class="empty-msg">Keine Buchungen vorhanden.</td></tr>';
            return;
        }

        // tabelle füllen
        daten.forEach(b => {
            const wohnung = b.apartmentName || 'Unbekannt';
            const preis = b.totalPrice ? b.totalPrice + ' €' : '-';
            
            const zeile = `
                <tr>
                    <td><span class="tag">${wohnung}</span></td>
                    <td>
                        <b>${b.name}</b><br>
                        <small>${b.adults} Erw., ${b.children} Kind</small>
                    </td>
                    <td>${b.checkIn}</td>
                    <td>${b.checkOut}</td>
                    <td>${preis}</td>
                    <td>
                        <button class="btn-delete" onclick="buchungLoeschen('${b.id}')">Löschen</button>
                    </td>
                </tr>
            `;
            liste.innerHTML += zeile;
        });
    })
    .catch(err => {
        console.error("fehler beim laden:", err);
    });
}

function buchungLoeschen(id) {
    if(!confirm("Wirklich löschen?")) return;

    // delete request senden 
    fetch('/api/bookings/' + id, { 
        method: 'DELETE'
    })
    .then(() => {
        // ansicht aktualisieren
        datenLaden(); 
    });
}