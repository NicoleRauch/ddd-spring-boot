package hotel.persistence;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long>, org.jmolecules.ddd.types.Repository<Payment, PaymentId> {

    List<Payment> findByCustomerName(String customerName);
}
