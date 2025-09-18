package com.hms.demo.repository;

import com.hms.demo.model.Appointment;
import com.hms.demo.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PatientRepository extends JpaRepository<Patient,Integer> {
    boolean existsByEmail(String email);

    Optional<Patient> findByEmail(String email);
    List<Appointment> getAppointmentsById(Integer id);
}
