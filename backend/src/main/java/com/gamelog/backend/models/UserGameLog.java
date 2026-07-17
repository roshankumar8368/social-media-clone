package com.gamelog.backend.models;

import jakarta.persistence.*;

@Entity
@Table(name = "user_game_logs")
public class UserGameLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User user;

    @ManyToOne
    private Game game;

    // ADD THESE THREE FIELDS
    private String status;
    private Integer rating;

    @Column(columnDefinition = "TEXT")
    private String reviewText;

    public UserGameLog() {}

    // Getters and Setters for everything
    public Long getId() { return id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public Game getGame() { return game; }
    public void setGame(Game game) { this.game = game; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
    public String getReviewText() { return reviewText; }
    public void setReviewText(String reviewText) { this.reviewText = reviewText; }
}