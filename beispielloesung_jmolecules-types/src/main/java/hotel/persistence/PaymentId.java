package hotel.persistence;

import jakarta.persistence.Embeddable;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import org.jmolecules.ddd.types.Identifier;

import java.util.Objects;

@Embeddable
public class PaymentId implements Identifier {

    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    protected PaymentId(){} // JPA

    public Long get(){ return id; }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof PaymentId paymentId)) return false;
        return Objects.equals(id, paymentId.id);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(id);
    }
}
