package com.hms.demo.controller;

import com.hms.demo.model.PatientBill;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/billing")
public class BillingController {

    private final List<PatientBill> bills = new ArrayList<>();
    private Long billIdCounter = 1L;

    @PostMapping("/generate")
    public PatientBill generateBill(@RequestBody PatientBill bill) {
        bill.setId(billIdCounter++);
        bill.setBillingDate(LocalDate.now());
        bill.setTotalAmount(
                bill.getConsultationFee() + bill.getMedicineCharges() + bill.getLabCharges()
        );
        bills.add(bill);
        return bill;
    }

    @GetMapping("/all")
    public List<PatientBill> getAllBills() {
        return bills;
    }
}
