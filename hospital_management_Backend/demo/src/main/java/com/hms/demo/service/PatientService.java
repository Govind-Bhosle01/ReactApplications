package com.hms.demo.service;

import com.hms.demo.DTO.AppointmentResponseDto;
import com.hms.demo.exceptions.UserAlreadyExistsException;
import com.hms.demo.model.Appointment;
import com.hms.demo.model.Patient;
import com.hms.demo.repository.PatientRepository;
import com.hms.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PatientService {

    @Autowired
    PasswordEncoder encoder;
    @Autowired
    private PatientRepository patientRepository;
    @Autowired
    private UserRepository userRepository;
    // CREATE
    public Patient addPatient(Patient patient) {
        if (patientRepository.existsByEmail(patient.getEmail())) {
            throw new IllegalArgumentException("Patient with email already exists.");
        }
        patient.setPassword(encoder.encode(patient.getPassword()));
        return patientRepository.save(patient);
    }

    // READ ALL
    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    // READ ONE
    public Optional<Patient> getPatientById(Integer id) {
        return patientRepository.findById(id);
    }

    // UPDATE
    public Patient updatePatient(Integer id, Patient updatedPatient) {
        return patientRepository.findById(id)
                .map(patient -> {
                    patient.setFirstName(updatedPatient.getFirstName());
                    patient.setLastName(updatedPatient.getLastName());
                    patient.setEmail(updatedPatient.getEmail());
                    patient.setGender(updatedPatient.getGender());
                    patient.setAge(updatedPatient.getAge());
                    patient.setContact(updatedPatient.getContact());
                    return patientRepository.save(patient);
                })
                .orElseThrow(() -> new RuntimeException("Patient not found with ID " + id));
    }

    // DELETE
    public void deletePatient(Integer id) {
        patientRepository.deleteById(id);
    }

    public Patient getLoggedInPatient() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return patientRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("Patient not found"));
    }
    public List<AppointmentResponseDto> getAppointmentsByPatientId(Integer patientId) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID " + patientId));
        List<Appointment> ll= patient.getAppointments();

        return ll.stream().map(appointment -> {
            AppointmentResponseDto dto=new AppointmentResponseDto();
             dto.setDoctorName(appointment.getDoctor().getFirstName()+" "+appointment.getDoctor().getLastName());
             dto.setReason(appointment.getReason());
             dto.setPrecaution(appointment.getPrecaution());
             dto.setStatus(appointment.getStatus().toString());
             dto.setAppointmentDate(appointment.getAppointmentDate());
             dto.setAppointmentTime(appointment.getAppointmentTime());
             dto.setId(Math.toIntExact(appointment.getId()));
             dto.setLocation(appointment.getLocation());

            return dto;
        }).toList();

    }
}

