# Beispiellösung: Das typbasierte jMolecules-Modell

Anstelle von Annotationen lässt sich das Modell auch über Interfaces ausdrücken – dann kann
der Compiler beim Validieren unterstützen:

- `implements Identifier`
- `implements ValueObject`
- `implements Entity<AR, E_ID>`
- `implements AggregateRoot<AR, AR_ID>`
- `implements Repository<AR, R_ID>`

In diesem Projekt sind die Klassen im Package `persistence` entsprechend umgestellt.

## Die Verletzung ist absichtlich noch drin

Der Architekturtest (`ArchUnitTest` mit `JMoleculesDddRules.all()`) schlägt fehl, damit man
sich eine echte Fehlermeldung ansehen kann:

```
[ERROR] Failures:
[ERROR]   Architecture Violation [Priority: MEDIUM] - Rule ...
Field h.p.BookingInterval.invoice refers to identifiable h.p.Invoice
```

Das `ValueObject` `BookingInterval` referenziert per `@ManyToOne` das ganze `AggregateRoot`
`Invoice`. Mögliche Auflösungen:

- Statt des ganzen `Invoice` nur die `InvoiceId` referenzieren.
- Fachlich genügt hier sogar ein boolesches Flag `isInvoiced`.
- jMolecules bietet dafür auch den Typ `Association<AR1, AR2_ID>`.

## Applikationsstart

```
./mvnw spring-boot:run
```

Oberfläche unter http://localhost:8080, H2-Konsole unter http://localhost:8080/h2-console
