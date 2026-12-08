# Aufgabe 3b: Named Interfaces implementieren

- Arbeite weiter mit deinem Java-Projekt (`pom.xml`) aus Aufgabe 3a – oder nutze einfach
  das Projekt in diesem Verzeichnis: es enthält die Beispiellösung für Aufgabe 3a.
- Suche dir einen Service aus (`PaymentService` oder `InvoiceService`).
- Extrahiere für diesen ein Interface und definiere dieses als Named Interface.
- Definiere das Named Interface als einzige erlaubte Abhängigkeit für das zugreifende Modul.
- Mache so viele Klassen wie möglich package-private. Welche müssen public bleiben?

## Applikationsstart

```
./mvnw spring-boot:run
```

Oberfläche unter http://localhost:8080, H2-Konsole unter http://localhost:8080/h2-console
