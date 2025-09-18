package com.hms.demo.controller;


import com.hms.demo.model.AvailableSlots;
import com.hms.demo.model.Doctor;
import com.hms.demo.model.SlotRequestDto;
import com.hms.demo.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    @Autowired
    private DoctorService doctorService;

    @PostMapping("/add")
    @PreAuthorize("ADMIN")
    public Doctor createDoctor(@RequestBody Doctor doctor) {
        return doctorService.addDoctor(doctor);
    }

    @GetMapping("/getall")
    public List<Doctor> getAllDoctors() {
        return doctorService.getAllDoctors();
    }

    @GetMapping("/{id}")
    public Doctor getDoctorById(@PathVariable Integer id) {
        return doctorService.getDoctorById(id).get();
    }

    @PutMapping("/update/{id}")
    @PreAuthorize("ADMIN")
    public Doctor updateDoctor(@PathVariable Integer id, @RequestBody Doctor doctor) {
        return doctorService.updateDoctor(id, doctor);
    }

    @DeleteMapping("/delete/{id}")
    @PreAuthorize("ADMIN")
    public void deleteDoctor(@PathVariable Integer id) {
        doctorService.deleteDoctor(id);
    }


    @PostMapping("/timeslot")
    @PreAuthorize("DOCTOR")
    public List<AvailableSlots> createTimeSlot(@RequestBody SlotRequestDto slotRequest) {
        return doctorService.createSlot(slotRequest);
    }

}

