# Legacy-Modernisierung mit DDD und Spring Boot – Übungsprojekte

Begleitcode zum Training „Legacy-Modernisierung mit DDD und Spring Boot“. Jeder Ordner ist ein eigenständiges
Spring-Boot-Projekt (Hotel-Beispieldomäne) und die Startsituation für eine Aufgabe.
Details stehen in der jeweiligen README. Innerhalb der Aufgaben 3, 3a und 3b baut jeder
Ordner auf dem vorigen auf: Wer eine Aufgabe nicht abschließt, arbeitet einfach mit dem
Stand im nächsten Ordner weiter. Die übrigen Ordner sind jeweils eigene Ausgangszustände.

| Ordner | Aufgabe | Thema |
| --- | --- | --- |
| [`aufgabe_1`](aufgabe_1) | 1 + 2 | Legacy-Code erkunden; Simple Application Modules mit Spring Modulith |
| [`aufgabe_3`](aufgabe_3) | 3 | Explizite Applikationsmodule und Verifikationstest |
| [`aufgabe_3a`](aufgabe_3a) | 3a | Abhängigkeitsverletzungen auflösen – enthält die Beispiellösung für Aufgabe 3 |
| [`aufgabe_3b`](aufgabe_3b) | 3b | Named Interfaces – enthält die Beispiellösung für Aufgabe 3a |
| [`aufgabe_5`](aufgabe_5) | 5 | jMolecules-Annotationen für Taktische Design Patterns |
| [`aufgabe_6`](aufgabe_6) | 6 | jMolecules Layered Architecture |
| [`beispielloesung_jmolecules-types`](beispielloesung_jmolecules-types) | – | Typbasiertes jMolecules-Modell – mit absichtlich noch offener Architekturverletzung |

## Applikationsstart

```
./mvnw spring-boot:run
```

Oberfläche unter http://localhost:8080, H2-Konsole unter http://localhost:8080/h2-console

## Foliensätze

- `ddd-mit-spring-boot-3-tage.pdf`
- `collaborative-data-modeling.pdf`
- `supple-design.pdf`
- `closure-of-operations.pdf`

## Weiterführende Links

Approval Testing und die Kata „Gilded Rose“ – ein Weg, Legacy-Code ohne vorhandene Tests
unter Testabdeckung zu bringen, bevor man ihn refactort:

- [Fun Refactoring! – Gilded Rose Kata, Hands-on with Approval Testing](https://www.youtube.com/watch?v=OdnV8hc9L7I)
- [Gain CONFIDENCE With Approval Testing](https://www.youtube.com/watch?v=5H2s1knHUlA)
