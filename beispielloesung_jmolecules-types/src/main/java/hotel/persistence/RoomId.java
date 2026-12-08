package hotel.persistence;

import jakarta.persistence.Embeddable;
import org.jmolecules.ddd.types.Identifier;

import java.util.Objects;

@Embeddable
public class RoomId implements Identifier {

    private String roomNumber;

    protected RoomId(){} // JPA

    public RoomId(String roomNumber){
        this.roomNumber = roomNumber;
    }

    public String get() { return roomNumber; }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof RoomId roomId)) return false;
        return Objects.equals(roomNumber, roomId.roomNumber);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(roomNumber);
    }
}

