package com.gamelog.backend.repositories;


import com.gamelog.backend.models.UserGameLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserGameLogRepository extends JpaRepository<UserGameLog, Long> {
    // This will fetch all games logged by a specific user (for their profile page)
    List<UserGameLog> findByUserId(Long userId);
}