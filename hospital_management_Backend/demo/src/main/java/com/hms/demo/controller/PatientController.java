package com.hms.demo.controller;

import com.hms.demo.DTO.AppointmentResponseDto;
import com.hms.demo.model.Appointment;
import com.hms.demo.model.Patient;
import com.hms.demo.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    @Autowired
    private PatientService patientService;

    @PostMapping("/create")
    public Patient createPatient(@RequestBody Patient patient) {

        return patientService.addPatient(patient);
    }

    @GetMapping("/getall")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public List<Patient> getAllPatients() {
        return patientService.getAllPatients();
    }

    @GetMapping("/{id}")
    public Optional<Patient> getPatientById(@PathVariable Integer id) {
        return patientService.getPatientById(id);
    }

    @PutMapping("/update/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public Patient updatePatient(@PathVariable Integer id, @RequestBody Patient patient) {
        return patientService.updatePatient(id, patient);
    }

    @DeleteMapping("delete/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public void deletePatient(@PathVariable Integer id) {
        patientService.deletePatient(id);
    }

    @GetMapping("/{id}/appointments")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR') or hasRole('ROLE_PATIENT')")
    public List<AppointmentResponseDto > getAppointmentsByPatientId(@PathVariable Integer id) {
        return patientService.getAppointmentsByPatientId(id);
    }
}
