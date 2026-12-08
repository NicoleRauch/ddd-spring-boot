package hotel.persistence;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
public class RoomBookings implements org.jmolecules.ddd.types.Entity<Invoice, RoomBookingsId> {

    @EmbeddedId
    private RoomBookingsId id = new RoomBookingsId();

    private String roomNumber;

    @OneToMany(cascade = CascadeType.DETACH)
    private List<BookingInterval> bookingIntervals = new ArrayList<>();

    public RoomBookings(String roomNumber, List<BookingInterval> bookingIntervals) {
        this.roomNumber = roomNumber;
        this.bookingIntervals = bookingIntervals;
    }

    // Für JPA erforderlicher Default-Konstruktor
    public RoomBookings() {}

    @Override
    public RoomBookingsId getId() {
        return id;
    }

    public String getRoomNumber() {
        return roomNumber;
    }

    public List<BookingInterval> getBookingIntervals() {
        return bookingIntervals;
    }
}

