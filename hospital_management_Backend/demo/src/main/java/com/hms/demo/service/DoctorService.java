package com.hms.demo.service;

import com.hms.demo.model.AvailableSlots;
import com.hms.demo.model.Doctor;
import com.hms.demo.model.SingleSlotDto;
import com.hms.demo.model.SlotRequestDto;
import com.hms.demo.repository.AvailableSlotsRepository;
import com.hms.demo.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class DoctorService {

    @Autowired
    private DoctorRepository doctorRepository;
    @Autowired
    private AvailableSlotsRepository availableSlotsRepository;


    // CREATE
    public Doctor addDoctor(Doctor doctor) {
        List<AvailableSlots> slots= doctor.getAvailableSlots();
                //slots.forEach(slot -> slot.setDoctor(doctor));
           for(AvailableSlots slot:slots){
               slot.setDoctor(doctor);
           }
           doctor.setExperience(new Random().nextInt(16) + 5);
          String[] specialities = {
                "Cardiologist", "Dermatologist", "Neurologist", "Orthopedic",
                "Pediatrician", "Psychiatrist", "Oncologist", "Gynecologist",
                "Ophthalmologist", "ENT Specialist"
          };
           doctor.setSpeciality(specialities[new Random().nextInt(specialities.length)]);
        return doctorRepository.save(doctor);
    }

    // READ ALL
    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    // READ ONE
    public Optional<Doctor> getDoctorById(Integer id) {
        return doctorRepository.findById(id);
    }

    // UPDATE
    public Doctor updateDoctor(Integer id, Doctor updatedDoctor) {
        return doctorRepository.findById(id)
                .map(doctor -> {
                    doctor.setFirstName(updatedDoctor.getFirstName());
                    doctor.setLastName(updatedDoctor.getLastName());
                    doctor.setEmail(updatedDoctor.getEmail());
                    doctor.setGender(updatedDoctor.getGender());
                    doctor.setSpeciality(updatedDoctor.getSpeciality());
                    doctor.setContact(updatedDoctor.getContact());
                    doctor.setAge(updatedDoctor.getAge());
                    doctor.setExperience(updatedDoctor.getExperience());
                    doctor.setCity(updatedDoctor.getCity());
                    return doctorRepository.save(doctor);
                })
                .orElseThrow(() -> new RuntimeException("Doctor not found with ID " + id));
    }

    // DELETE
    public void deleteDoctor(Integer id) {
        if(getDoctorById(id).isPresent()) {
            doctorRepository.deleteById(id);
        }
        else{
            throw new RuntimeException("Doctor not found for deletion");
        }
    }

    public List<AvailableSlots> createSlot(SlotRequestDto slotRequest) {
        Doctor doctor = doctorRepository.findById(slotRequest.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        List<AvailableSlots> slotList = new ArrayList<>();

        for (SingleSlotDto singleSlot : slotRequest.getSlots()) {
            if (singleSlot.getDate() == null || singleSlot.getStartTime() == null || singleSlot.getEndTime() == null) {
                throw new IllegalArgumentException("Date, start time, and end time must not be null");
            }

            LocalDate date;
            LocalTime startTime;
            LocalTime endTime;

            try {
                date = LocalDate.parse(singleSlot.getDate());
                startTime = LocalTime.parse(singleSlot.getStartTime());
                endTime = LocalTime.parse(singleSlot.getEndTime());
            } catch (DateTimeParseException e) {
                throw new IllegalArgumentException("Invalid date or time format: " + e.getMessage());
            }

            AvailableSlots slot = new AvailableSlots();
            slot.setDoctor(doctor);
            slot.setDate(date);
            slot.setStartTime(startTime);
            slot.setEndTime(endTime);
            slot.setBooked(false);
            slotList.add(slot);
        }

        return availableSlotsRepository.saveAll(slotList);
    }

}
