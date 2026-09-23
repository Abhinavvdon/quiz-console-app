package com.quizapp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class QuestionCreateRequest {

    @NotBlank(message = "Question text is required")
    @Size(max = 1000, message = "Question text must be under 1000 characters")
    private String questionText;

    @NotBlank(message = "Option 1 is required")
    private String opt1;

    @NotBlank(message = "Option 2 is required")
    private String opt2;

    @NotBlank(message = "Option 3 is required")
    private String opt3;

    @NotBlank(message = "Option 4 is required")
    private String opt4;

    @NotBlank(message = "Answer is required")
    private String answer;

    @NotBlank(message = "Category is required")
    private String category;

    @NotBlank(message = "Difficulty is required")
    private String difficulty;

    private String explanation;

    public QuestionCreateRequest() {
    }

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

    public String getAnswer() { return answer; }
    public void setAnswer(String answer) { this.answer = answer; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
}
