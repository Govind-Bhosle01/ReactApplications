package com.hms.demo.repository;

import com.hms.demo.model.Appointment;
import com.hms.demo.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment,Integer> {
    List<Appointment> findByDoctor(Doctor doctor);

}
