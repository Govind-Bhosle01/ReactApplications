package com.hms.demo.service;

import com.hms.demo.model.AvailableSlots;
import com.hms.demo.repository.AvailableSlotsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AvailableSlotsService {

    @Autowired
    private AvailableSlotsRepository slotsRepository;

    public List<AvailableSlots> getAvailableSlots(Integer doctorId, LocalDate date) {
        return slotsRepository.findByDoctorIdAndDateAndIsBookedFalse(doctorId, date);
    }

    public AvailableSlots bookSlot(Long slotId) {
        AvailableSlots slot = slotsRepository.findById(slotId).orElseThrow();
        slot.setBooked(true);
        return slotsRepository.save(slot);
    }
}
