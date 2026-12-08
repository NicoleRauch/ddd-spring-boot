package hotel.persistence;

import jakarta.persistence.Embeddable;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import org.jmolecules.ddd.types.Identifier;

@Embeddable
public class RoomBookingsId implements Identifier {

    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

}
