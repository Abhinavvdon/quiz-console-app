package com.quizapp.dto;

public class QuizAnswerSubmission {
    private Long questionId;
    private String selectedOption;

    public QuizAnswerSubmission() {
    }

    public QuizAnswerSubmission(Long questionId, String selectedOption) {
        this.questionId = questionId;
        this.selectedOption = selectedOption;
    }

    public Long getQuestionId() { return questionId; }
    public void setQuestionId(Long questionId) { this.questionId = questionId; }

    public String getSelectedOption() { return selectedOption; }
    public void setSelectedOption(String selectedOption) { this.selectedOption = selectedOption; }
}
