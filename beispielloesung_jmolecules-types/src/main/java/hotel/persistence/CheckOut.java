package hotel.persistence;

import jakarta.persistence.Embeddable;
import org.jmolecules.ddd.types.ValueObject;

import java.time.LocalDate;

@Embeddable
public class CheckOut implements ValueObject {

    private LocalDate date;

    public CheckOut(LocalDate date) {
        this.date = date;
    }

    public CheckOut() {}
}
