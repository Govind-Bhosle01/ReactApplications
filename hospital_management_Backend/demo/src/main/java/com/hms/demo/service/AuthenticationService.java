package com.hms.demo.service;

import com.hms.demo.DTO.LoginUserDto;
import com.hms.demo.DTO.RegisterUserDto;
import com.hms.demo.Enum.Role;
import com.hms.demo.exceptions.UserAlreadyExistsException;
import com.hms.demo.model.AvailableSlots;
import com.hms.demo.model.Doctor;
import com.hms.demo.model.Patient;
import com.hms.demo.model.User;
import com.hms.demo.repository.DoctorRepository;
import com.hms.demo.repository.PatientRepository;
import com.hms.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
public class AuthenticationService {
    private final UserRepository userRepository;
    @Autowired
    private PatientRepository patientRepository;
    @Autowired
    private DoctorRepository doctorRepository;
    @Autowired
    private  DoctorService doctorService;

    private final PasswordEncoder passwordEncoder;

    private final AuthenticationManager authenticationManager;

    public AuthenticationService(
            UserRepository userRepository,
            AuthenticationManager authenticationManager,
            PasswordEncoder passwordEncoder
    ) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User signup(RegisterUserDto input) {
        User user = new User();
                user.setFullName(input.getFirstName());
                user.setEmail(input.getEmail());
                user.setPassword(passwordEncoder.encode(input.getPassword()));
                user.setRole(input.getRole());

                if(userRepository.findByEmail(user.getEmail()).isPresent()){
                  throw new   UserAlreadyExistsException("User already present in db");
                }

        User saveduser=userRepository.save(user);
        if (input.getRole() == Role.PATIENT) {
            Patient patient = new Patient();
            patient.setUser(saveduser);
            patient.setFirstName(input.getFirstName());
            patient.setLastName(input.getLastName());
            patient.setEmail(input.getEmail());
            patient.setPassword(passwordEncoder.encode(input.getPassword()));
            patient.setAge(input.getAge());
            patient.setGender(input.getGender());
            patientRepository.save(patient);

        }
        if (input.getRole() == Role.DOCTOR) {
            Doctor doctor = new Doctor();
            doctor.setUser(saveduser);
            doctor.setFirstName(input.getFirstName());
            doctor.setLastName(input.getLastName());
            doctor.setEmail(input.getEmail());
            doctor.setCity(input.getCity());
            doctor.setContact(input.getContact());
            doctor.setAge(input.getAge());
            doctor.setGender(input.getGender());
            doctor.setExperience((int)(Math.random() * 16) + 5);
            String[] specialties = {
            "Cardiology", "Dermatology", "Neurology", "Pediatrics", "Orthopedics", "Oncology", "Psychiatry", "Radiology", "Endocrinology", "Gastroenterology"};
            doctor.setSpeciality(specialties[new Random().nextInt(specialties.length)]);
            doctorRepository.save(doctor);

        }
        return saveduser;
    }

    public User authenticate(LoginUserDto input) {
        // Fetch the user from the database
        User user = userRepository.findByEmail(input.getEmail())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        // Extract roles from user entity and convert to GrantedAuthority list
        List<GrantedAuthority> authorities = user.getAuthorities().stream()
                .map(role -> new SimpleGrantedAuthority("ROLE_" + role.getAuthority())) // prefix with ROLE_
                .collect(Collectors.toList());

        Integer id= userRepository.findByEmail(input.getEmail()).get().getId();
       // user.setId(id);
        System.out.println(id);

        String currentRole = authorities.stream()
                .map(GrantedAuthority::getAuthority) // Get the full role string e.g., "ROLE_ADMIN"
                .map(role -> role.replace("ROLE_", "")) // Remove the prefix
                .findFirst() // Assuming you're interested in the first or "current" role
                .orElse("UNKNOWN"); // Default fallback if no roles are found

        System.out.println("Current role: " + currentRole);
        user.setRole(Role.valueOf(currentRole));
        // Perform authentication
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        input.getEmail(),
                        input.getPassword(),
                        authorities
                )
        );

        return user;
    }

}
