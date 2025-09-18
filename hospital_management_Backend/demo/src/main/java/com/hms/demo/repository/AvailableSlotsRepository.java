package com.hms.demo.repository;

import com.hms.demo.model.AvailableSlots;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface AvailableSlotsRepository extends JpaRepository<AvailableSlots, Long> {
    List<AvailableSlots> findByDoctorIdAndDateAndIsBookedFalse(Integer doctorId, LocalDate date);
}
