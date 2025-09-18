package com.hms.demo.controller;

import com.hms.demo.model.AvailableSlots;
import com.hms.demo.service.AvailableSlotsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/slots")
public class AvailableSlotsController {

    @Autowired
    private AvailableSlotsService slotsService;

    @GetMapping("/available")
    public List<AvailableSlots> getAvailableSlots(
            @RequestParam Integer doctorId,
            @RequestParam String date
    ) {
        return slotsService.getAvailableSlots(doctorId, LocalDate.parse(date));
    }

    @PostMapping("/book/{slotId}")
    public AvailableSlots bookSlot(@PathVariable Long slotId) {
        return slotsService.bookSlot(slotId);
    }
}

