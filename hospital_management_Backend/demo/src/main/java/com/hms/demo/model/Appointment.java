package com.hms.demo.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.hms.demo.Enum.Status;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JsonIgnore
    @JoinColumn(name = "doctor_id", nullable = true)
    private Doctor doctor;

    @ManyToOne(fetch = FetchType.LAZY)
    @JsonBackReference
    @JoinColumn(name = "patient_id", nullable = true)
    private Patient patient;

    @JsonProperty("date")
    private String appointmentDate;
    @JsonProperty("time")
    private String appointmentTime;

    @Enumerated(EnumType.STRING)
    private Status status;

    @Column(length = 500)
    private String reason;

    @Column(length = 1000)
    private String precaution="Take a Rest";

    private String location="Pune";


}
