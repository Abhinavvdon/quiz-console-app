package com.quizapp.dto;

public class QuestionEvaluation {
    private Long questionId;
    private String questionText;
    private String opt1;
    private String opt2;
    private String opt3;
    private String opt4;
    private String selectedOption;
    private String correctOption;
    private boolean isCorrect;
    private String explanation;

    public QuestionEvaluation() {
    }

    public QuestionEvaluation(Long questionId, String questionText, String opt1, String opt2, String opt3, String opt4, String selectedOption, String correctOption, boolean isCorrect, String explanation) {
        this.questionId = questionId;
        this.questionText = questionText;
        this.opt1 = opt1;
        this.opt2 = opt2;
        this.opt3 = opt3;
        this.opt4 = opt4;
        this.selectedOption = selectedOption;
        this.correctOption = correctOption;
        this.isCorrect = isCorrect;
        this.explanation = explanation;
    }

    public Long getQuestionId() { return questionId; }
    public void setQuestionId(Long questionId) { this.questionId = questionId; }

    public String getQuestionText() { return questionText; }
    public void setQuestionText(String questionText) { this.questionText = questionText; }

    public String getOpt1() { return opt1; }
    public void setOpt1(String opt1) { this.opt1 = opt1; }

    public String getOpt2() { return opt2; }
    public void setOpt2(String opt2) { this.opt2 = opt2; }

    public String getOpt3() { return opt3; }
    public void setOpt3(String opt3) { this.opt3 = opt3; }

    public String getOpt4() { return opt4; }
    public void setOpt4(String opt4) { this.opt4 = opt4; }

    public String getSelectedOption() { return selectedOption; }
    public void setSelectedOption(String selectedOption) { this.selectedOption = selectedOption; }

    public String getCorrectOption() { return correctOption; }
    public void setCorrectOption(String correctOption) { this.correctOption = correctOption; }

    public boolean isCorrect() { return isCorrect; }
    public void setCorrect(boolean correct) { isCorrect = correct; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
}
