package com.quizapp.dto;

import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public class QuizSubmitRequest {

    private String playerName;
    private String category;
    private int timeTakenSeconds;

    @NotEmpty(message = "Answers cannot be empty")
    private List<QuizAnswerSubmission> answers;

    public QuizSubmitRequest() {
    }

    public QuizSubmitRequest(String playerName, String category, int timeTakenSeconds, List<QuizAnswerSubmission> answers) {
        this.playerName = playerName;
        this.category = category;
        this.timeTakenSeconds = timeTakenSeconds;
        this.answers = answers;
    }

    public String getPlayerName() { return playerName; }
    public void setPlayerName(String playerName) { this.playerName = playerName; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public int getTimeTakenSeconds() { return timeTakenSeconds; }
    public void setTimeTakenSeconds(int timeTakenSeconds) { this.timeTakenSeconds = timeTakenSeconds; }

    public List<QuizAnswerSubmission> getAnswers() { return answers; }
    public void setAnswers(List<QuizAnswerSubmission> answers) { this.answers = answers; }
}
