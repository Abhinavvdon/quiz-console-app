package com.quizapp.dto;

import java.time.LocalDateTime;

public class LeaderboardEntry {
    private Long id;
    private String playerName;
    private int score;
    private int totalQuestions;
    private double percentage;
    private int timeTakenSeconds;
    private String category;
    private LocalDateTime completedAt;

    public LeaderboardEntry() {
    }

    public LeaderboardEntry(Long id, String playerName, int score, int totalQuestions, double percentage, int timeTakenSeconds, String category, LocalDateTime completedAt) {
        this.id = id;
        this.playerName = playerName;
        this.score = score;
        this.totalQuestions = totalQuestions;
        this.percentage = percentage;
        this.timeTakenSeconds = timeTakenSeconds;
        this.category = category;
        this.completedAt = completedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPlayerName() { return playerName; }
    public void setPlayerName(String playerName) { this.playerName = playerName; }

    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }

    public int getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(int totalQuestions) { this.totalQuestions = totalQuestions; }

    public double getPercentage() { return percentage; }
    public void setPercentage(double percentage) { this.percentage = percentage; }

    public int getTimeTakenSeconds() { return timeTakenSeconds; }
    public void setTimeTakenSeconds(int timeTakenSeconds) { this.timeTakenSeconds = timeTakenSeconds; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public LocalDateTime getCompletedAt() { return completedAt; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
}
