package com.gamelog.backend.repositories;



import com.gamelog.backend.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Spring Boot is so smart that just by naming this method correctly,
    // it writes the SQL to find a user by their username automatically!
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
}