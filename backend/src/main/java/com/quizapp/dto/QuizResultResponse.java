package com.quizapp.dto;

import java.util.List;

public class QuizResultResponse {
    private int score;
    private int totalQuestions;
    private double percentage;
    private boolean passed;
    private String grade; // S, A, B, C, F
    private int timeTakenSeconds;
    private String category;
    private List<QuestionEvaluation> evaluations;

    public QuizResultResponse() {
    }

    public QuizResultResponse(int score, int totalQuestions, double percentage, boolean passed, String grade, int timeTakenSeconds, String category, List<QuestionEvaluation> evaluations) {
        this.score = score;
        this.totalQuestions = totalQuestions;
        this.percentage = percentage;
        this.passed = passed;
        this.grade = grade;
        this.timeTakenSeconds = timeTakenSeconds;
        this.category = category;
        this.evaluations = evaluations;
    }

    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }

    public int getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(int totalQuestions) { this.totalQuestions = totalQuestions; }

    public double getPercentage() { return percentage; }
    public void setPercentage(double percentage) { this.percentage = percentage; }

    public boolean isPassed() { return passed; }
    public void setPassed(boolean passed) { this.passed = passed; }

    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }

    public int getTimeTakenSeconds() { return timeTakenSeconds; }
    public void setTimeTakenSeconds(int timeTakenSeconds) { this.timeTakenSeconds = timeTakenSeconds; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public List<QuestionEvaluation> getEvaluations() { return evaluations; }
    public void setEvaluations(List<QuestionEvaluation> evaluations) { this.evaluations = evaluations; }
}
