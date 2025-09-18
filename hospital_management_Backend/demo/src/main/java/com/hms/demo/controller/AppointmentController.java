package com.hms.demo.controller;

import com.hms.demo.DTO.AppointmentResponseDto;
import com.hms.demo.Enum.Status;
import com.hms.demo.model.Appointment;
import com.hms.demo.model.Patient;
import com.hms.demo.repository.DoctorRepository;
import com.hms.demo.service.AppointmentService;
import com.hms.demo.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;
    @Autowired
    private PatientService patientService;
    @Autowired
    private DoctorRepository doctorRepository;

    @PostMapping("/create")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<AppointmentResponseDto> createAppointment(@RequestBody Appointment appointment , @RequestParam("drid") Integer id) {
        Patient loggedInPatient = patientService.getLoggedInPatient();
        appointment.setPatient(loggedInPatient);
        appointment.setDoctor(doctorRepository.getById(id));
        appointment.setStatus(Status.PENDING);

        // You can also determine doctor from context or logic here
        return ResponseEntity.ok(appointmentService.saveAppointment(appointment));
    }
    @GetMapping("/getall")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public List<Appointment> getAllAppointments() {
        return appointmentService.getAllAppointments();
    }

    @GetMapping("/getall/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('DOCTOR')")
    public List<AppointmentResponseDto> getAllAppointments(@PathVariable("id") Integer id) {
        return appointmentService.getAllAppointments().stream()
                .filter(apt -> apt.getDoctor() != null && apt.getDoctor().getId().equals(id))
                .map(this::mapToDto)
                .toList();
    }


    @GetMapping("get/{id}")
    public Appointment getAppointmentById(@PathVariable Integer id) {
        return appointmentService.getAppointmentById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
    }

    @PutMapping("/update/{id}")
    @CrossOrigin(origins = "http://localhost:5173")
    public AppointmentResponseDto  updateAppointment(@PathVariable Integer id, @RequestBody Appointment appointment) {
        return appointmentService.updateAppointment(id, appointment);

    }

    @DeleteMapping("/delete/{id}")
    public void deleteAppointment(@PathVariable Integer id) {
        appointmentService.deleteAppointment(id);
    }
    private AppointmentResponseDto mapToDto(Appointment appointment) {
        AppointmentResponseDto dto = new AppointmentResponseDto();
        dto.setId(appointment.getId().intValue());
        dto.setAppointmentDate(appointment.getAppointmentDate());
        dto.setAppointmentTime(appointment.getAppointmentTime());
        dto.setStatus(appointment.getStatus().name());
        dto.setReason(appointment.getReason());
        dto.setPrecaution(appointment.getPrecaution());
        dto.setLocation(appointment.getLocation());

        if (appointment.getDoctor() != null) {
            dto.setDoctorName("Dr. " + appointment.getDoctor().getFirstName() + " " + appointment.getDoctor().getLastName());
        }

        return dto;
    }


}
