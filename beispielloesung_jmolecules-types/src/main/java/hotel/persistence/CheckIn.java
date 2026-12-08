package hotel.persistence;

import jakarta.persistence.Embeddable;
import org.jmolecules.ddd.types.ValueObject;

import java.time.LocalDate;

@Embeddable
public class CheckIn implements ValueObject {

    private LocalDate date;

    public CheckIn(LocalDate date) {
        this.date = date;
    }

    public CheckIn() {}
}
