<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <title>Admin - Buchungsverwaltung</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 20px;">
            <h1>Verwaltung</h1>
            <a href="/index.html" style="color: #666; text-decoration: none;">Zurück zur Startseite</a>
        </div>
        
        <table id="table">
            <thead>
                <tr>
                    <th>Wohnung</th>
                    <th>Gast Name</th>
                    <th>Anreise</th>
                    <th>Abreise</th>
                    <th>Preis</th>
                    <th>Aktion</th>
                </tr>
            </thead>
            <tbody id="list">
                <!-- Hier kommen die Daten rein -->
            </tbody>
        </table>
        <div id="loading" class="empty-msg">Lade Daten...</div>
    </div>

    <script src="admin.js"></script>
</body>
</html>