package com.quizapp.dto;

import java.util.Map;

public class QuizStats {
    private long totalQuestions;
    private long totalQuizzesTaken;
    private double averageScorePercentage;
    private Map<String, Long> questionsByCategory;

    public QuizStats() {
    }

    public QuizStats(long totalQuestions, long totalQuizzesTaken, double averageScorePercentage, Map<String, Long> questionsByCategory) {
        this.totalQuestions = totalQuestions;
        this.totalQuizzesTaken = totalQuizzesTaken;
        this.averageScorePercentage = averageScorePercentage;
        this.questionsByCategory = questionsByCategory;
    }

    public long getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(long totalQuestions) { this.totalQuestions = totalQuestions; }

    public long getTotalQuizzesTaken() { return totalQuizzesTaken; }
    public void setTotalQuizzesTaken(long totalQuizzesTaken) { this.totalQuizzesTaken = totalQuizzesTaken; }

    public double getAverageScorePercentage() { return averageScorePercentage; }
    public void setAverageScorePercentage(double averageScorePercentage) { this.averageScorePercentage = averageScorePercentage; }

    public Map<String, Long> getQuestionsByCategory() { return questionsByCategory; }
    public void setQuestionsByCategory(Map<String, Long> questionsByCategory) { this.questionsByCategory = questionsByCategory; }
}
