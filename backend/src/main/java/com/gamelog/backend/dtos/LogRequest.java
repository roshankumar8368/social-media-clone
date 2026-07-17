package com.gamelog.backend.dtos;

public class LogRequest {
    private Long userId;
    private Long gameId;
    private String status;
    private Integer rating;
    private String reviewText;

    public LogRequest() {}

    // Getters
    public Long getUserId() { return userId; }
    public Long getGameId() { return gameId; }
    public String getStatus() { return status; }
    public Integer getRating() { return rating; }
    public String getReviewText() { return reviewText; }

    // Setters
    public void setUserId(Long userId) { this.userId = userId; }
    public void setGameId(Long gameId) { this.gameId = gameId; }
    public void setStatus(String status) { this.status = status; }
    public void setRating(Integer rating) { this.rating = rating; }
    public void setReviewText(String reviewText) { this.reviewText = reviewText; }
}