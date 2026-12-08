# Aufgabe 1: Legacy-Code Basis erkunden

- Öffnet das Java-Projekt (`pom.xml`) in diesem Verzeichnis.
- Führt `./mvnw clean install` aus.
- In Paaren: Verschafft euch einen Überblick über den vorhandenen Code.
  - Welche Klassen gibt es?
  - Was fällt euch in der Struktur auf?
- Achtet dabei besonders auf mögliche Code- oder Architektursmells.
  - Was gefällt euch nicht am Code?
  - Was würdet ihr in einem Review kritisieren?
  - Was gefällt euch gut?
- Notiert eure Beobachtungen stichpunktartig.
- Teilt eure Erkenntnisse.

# Aufgabe 2: Simple Applikationsmodule implementieren und testen

- Nutze das Projekt aus Aufgabe 1.
- Implementiere die *simple application modules* mit Spring Modulith.
- Lege die folgenden Module an und sortiere alle Klassen in eines dieser Module ein:
  `hotel`, `payment`, `invoice`, `shared`.
- Lass dir die aktuelle Modulstruktur als Text ausgeben.
- Überprüfe die Modulstruktur mit Hilfe des Verifikationstests.
  - Auftretende Verletzungen müsst ihr nicht sofort auflösen – versucht eher zu verstehen,
    was das Problem ist.

## Applikationsstart

```
./mvnw spring-boot:run
```

Oberfläche unter http://localhost:8080, H2-Konsole unter http://localhost:8080/h2-console
