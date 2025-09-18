package com.hms.demo.model;

import lombok.Data;
import java.time.LocalDate;

@Data
public class PatientBill {
    private Long id;
    private String patientName;
    private String doctorName;
    private String diagnosis;
    private double consultationFee;
    private double medicineCharges;
    private double labCharges;
    private double totalAmount;
    private LocalDate billingDate;
}
