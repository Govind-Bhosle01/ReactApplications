package com.hms.demo.service;

import com.hms.demo.DTO.AppointmentResponseDto;
import com.hms.demo.Enum.Status;
import com.hms.demo.model.Doctor;
import com.hms.demo.repository.DoctorRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.hms.demo.model.Appointment;
import com.hms.demo.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.Optional;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;
    @Autowired
    private DoctorRepository doctorRepository;

    public AppointmentResponseDto saveAppointment(Appointment appointment) {
        AppointmentResponseDto apptresp=new AppointmentResponseDto();
        Appointment res= appointmentRepository.save(appointment);

        apptresp.setAppointmentDate(res.getAppointmentDate());
        apptresp.setAppointmentTime(res.getAppointmentTime());
        apptresp.setLocation(res.getLocation());
        apptresp.setReason(res.getReason());
        apptresp.setStatus(Status.PENDING.toString());
        apptresp.setPrecaution("Take Rest");
        apptresp.setDoctorName(res.getDoctor().getFirstName()+res.getDoctor().getLastName());
        return apptresp;
    }

    public List<Appointment> getAllAppointments() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName(); // gets the email/username of logged-in user

        // Check if the user has role DOCTOR
        boolean isDoctor = authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_DOCTOR"));

        if (isDoctor) {
            Doctor doctor = doctorRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("Doctor not found"));
            return appointmentRepository.findByDoctor(doctor);
        }

        // For other roles (e.g. ADMIN), return all appointments
        return appointmentRepository.findAll();
    }


    public Optional<Appointment> getAppointmentById(Integer id) {
        return appointmentRepository.findById(id);
    }

    public void deleteAppointment(Integer id) {
        appointmentRepository.deleteById(id);
    }

    public AppointmentResponseDto updateAppointment(Integer id, Appointment appointmentDetails) {
        return appointmentRepository.findById(id).map(appointment -> {
            appointment.setStatus(appointmentDetails.getStatus());

            // Only update other fields if they are not null
            if (appointmentDetails.getAppointmentDate() != null)
                appointment.setAppointmentDate(appointmentDetails.getAppointmentDate());
            if (appointmentDetails.getAppointmentTime() != null)
                appointment.setAppointmentTime(appointmentDetails.getAppointmentTime());
            if (appointmentDetails.getDoctor() != null)
                appointment.setDoctor(appointmentDetails.getDoctor());
            if (appointmentDetails.getPatient() != null)
                appointment.setPatient(appointmentDetails.getPatient());
            if (appointmentDetails.getReason() != null)
                appointment.setReason(appointmentDetails.getReason());
            if (appointmentDetails.getPrecaution() != null)
                appointment.setPrecaution(appointmentDetails.getPrecaution());
            if (appointmentDetails.getLocation() != null)
                appointment.setLocation(appointmentDetails.getLocation());

            Appointment updatedAppointment = appointmentRepository.save(appointment);
            return mapToDto(updatedAppointment);
        }).orElseThrow(() -> new RuntimeException("Appointment not found"));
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
