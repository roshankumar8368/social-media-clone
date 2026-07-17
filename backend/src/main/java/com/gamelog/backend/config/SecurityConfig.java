package com.gamelog.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                // 1. Disable CSRF (Cross-Site Request Forgery) because we are building a stateless REST API
                .csrf(csrf -> csrf.disable())
                // 2. Enable CORS so your React app can still talk to it
                .cors(Customizer.withDefaults())
                // 3. Configure which endpoints are public and which are locked
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/users/register", "/api/users/verify", "/api/users/login", "/api/status").permitAll()
                        .anyRequest().authenticated()
                );

        return http.build();
    }

    // 🌟 This is the "Shredder". It scrambles passwords using the BCrypt algorithm.
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}