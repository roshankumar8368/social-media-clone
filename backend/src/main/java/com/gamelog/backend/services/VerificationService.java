package com.gamelog.backend.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;

@Service
public class VerificationService {

    @Autowired
    private JavaMailSender mailSender;

    // We use SecureRandom instead of standard Random for security purposes (harder to predict)
    private static final SecureRandom secureRandom = new SecureRandom();

    /**
     * Generates a 6-digit OTP
     * @return String representation of the OTP
     */
    public String generateOTP() {
        // Generates a random number between 100000 and 999999
        int otp = 100000 + secureRandom.nextInt(900000);
        return String.valueOf(otp);
    }

    /**
     * Sends the OTP to the specified email address
     * @param toEmail The user's email address
     * @param otp The 6-digit code
     */
    public void sendOtpEmail(String toEmail, String otp) {
        SimpleMailMessage message = new SimpleMailMessage();

        // The sender email should match what you put in application.properties
        message.setFrom("your-project-email@gmail.com");
        message.setTo(toEmail);
        message.setSubject("Your GameLog | MovieLog Verification Code");

        String emailBody = "Welcome to GameLog | MovieLog!\n\n"
                + "To complete your registration, please enter the following 6-digit code:\n\n"
                + "   " + otp + "   \n\n"
                + "This code will expire in 5 minutes.\n"
                + "If you did not request this, please ignore this email.";

        message.setText(emailBody);

        try {
            mailSender.send(message);
            System.out.println("OTP successfully sent to " + toEmail);
        } catch (Exception e) {
            System.err.println("Failed to send OTP to " + toEmail);
            e.printStackTrace();
        }
    }
}