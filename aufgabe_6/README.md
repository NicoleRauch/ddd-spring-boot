# Aufgabe 6: jMolecules Layered Architecture annotieren

- Nutze das Projekt in diesem Ordner.
- Annotiere sämtliche Packages mit einem der folgenden Architekturlayer:
  - `InterfaceLayer`
  - `ApplicationLayer`
  - `DomainLayer`
  - `InfrastructureLayer`
- Teste mit Hilfe von `JMoleculesArchitectureRules.ensureLayering()` die Einhaltung
  der Schichtenarchitektur.

## Applikationsstart

```
./mvnw spring-boot:run
```

Oberfläche unter http://localhost:8080, H2-Konsole unter http://localhost:8080/h2-console
