package com.gamelog.backend.controllers;

import com.gamelog.backend.dtos.LogRequest;
import com.gamelog.backend.models.Game;
import com.gamelog.backend.models.User;
import com.gamelog.backend.models.UserGameLog;
import com.gamelog.backend.repositories.GameRepository;
import com.gamelog.backend.repositories.UserGameLogRepository;
import com.gamelog.backend.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/logs")
@CrossOrigin(origins = "http://localhost:5173")
public class UserGameLogController {

    @Autowired
    private UserGameLogRepository logRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private GameRepository gameRepository;

    // 1. Endpoint to Log a Game
    @PostMapping
    public ResponseEntity<?> logGame(@RequestBody LogRequest request) {
        Optional<User> userOpt = userRepository.findById(request.getUserId());
        Optional<Game> gameOpt = gameRepository.findById(request.getGameId());

        if (userOpt.isEmpty() || gameOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("User or Game not found!");
        }

        UserGameLog log = new UserGameLog();
        log.setUser(userOpt.get());
        log.setGame(gameOpt.get());
        log.setStatus(request.getStatus());
        log.setRating(request.getRating());
        log.setReviewText(request.getReviewText());

        UserGameLog savedLog = logRepository.save(log);
        return ResponseEntity.ok(savedLog);
    }

    // 2. Endpoint to get all games logged by a specific user (For their Profile Page)
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<UserGameLog>> getUserLogs(@PathVariable Long userId) {
        List<UserGameLog> logs = logRepository.findByUserId(userId);
        return ResponseEntity.ok(logs);
    }
}