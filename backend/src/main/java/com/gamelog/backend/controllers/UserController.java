package com.gamelog.backend.controllers;

import com.gamelog.backend.models.User;
import com.gamelog.backend.repositories.UserRepository;
import com.gamelog.backend.services.VerificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder; // 🌟 Imported PasswordEncoder
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private VerificationService verificationService;

    // 🌟 1. Inject the Password Encoder (The Shredder)
    @Autowired
    private PasswordEncoder passwordEncoder;

    // -------------------------------------------------------------------
    // 1. REGISTRATION (Step 1: Save Pending User, Hash Password & Send Email)
    // -------------------------------------------------------------------
    @PostMapping(value = "/register", consumes = "application/json")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Email already exists");
        }
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("Username already exists");
        }

        // Generate the 6-digit OTP
        String generatedOtp = verificationService.generateOTP();

        // Attach OTP and lock the account
        user.setOtp(generatedOtp);
        user.setVerified(false);

        // 🌟 SCRAMBLE THE PASSWORD before saving it to the database!
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // Save to database
        userRepository.save(user);

        // Send the email
        verificationService.sendOtpEmail(user.getEmail(), generatedOtp);

        return ResponseEntity.ok("Registration successful. Please check your email for the OTP verification code.");
    }

    // -------------------------------------------------------------------
    // 2. VERIFICATION (Step 2: Check the Code)
    // -------------------------------------------------------------------
    @PostMapping(value = "/verify", consumes = "application/json")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String otp = request.get("otp");

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isPresent()) {
            User user = userOpt.get();

            // Check if the OTP matches
            if (user.getOtp() != null && user.getOtp().equals(otp)) {
                // Success! Unlock the account
                user.setVerified(true);
                user.setOtp(null); // Clear the OTP so it can't be reused
                userRepository.save(user);

                return ResponseEntity.ok("Email verified successfully! You can now log in.");
            } else {
                return ResponseEntity.badRequest().body("Invalid OTP code.");
            }
        }
        return ResponseEntity.status(404).body("User not found.");
    }

    // -------------------------------------------------------------------
    // 3. LOGIN (Locked down & using BCrypt)
    // -------------------------------------------------------------------
    @PostMapping(value = "/login", consumes = "application/json")
    public ResponseEntity<?> loginUser(@RequestBody User loginDetails) {
        Optional<User> userOpt = userRepository.findByUsername(loginDetails.getUsername());

        if (userOpt.isPresent()) {
            User user = userOpt.get();

            // Security Check: Block login if they haven't verified their email
            if (!user.isVerified()) {
                return ResponseEntity.status(403).body("Account locked. Please verify your email with the OTP sent to you.");
            }

            // 🌟 Use BCrypt's .matches() to compare the typed password against the hashed database password
            if (passwordEncoder.matches(loginDetails.getPassword(), user.getPassword())) {
                return ResponseEntity.ok(user);
            } else {
                return ResponseEntity.status(401).body("Invalid password");
            }
        } else {
            return ResponseEntity.status(404).body("User not found");
        }
    }
}