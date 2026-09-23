package com.quizapp.controller;

import com.quizapp.dto.QuestionResponse;
import com.quizapp.dto.QuizResultResponse;
import com.quizapp.dto.QuizSubmitRequest;
import com.quizapp.service.QuestionService;
import com.quizapp.service.QuizService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz")
@CrossOrigin(origins = "*")
@Tag(name = "Quiz Session", description = "Endpoints for playing quizzes and evaluating scores")
public class QuizController {

    private final QuizService quizService;
    private final QuestionService questionService;

    public QuizController(QuizService quizService, QuestionService questionService) {
        this.quizService = quizService;
        this.questionService = questionService;
    }

    @GetMapping("/random")
    @Operation(summary = "Get randomized questions for a quiz (answers hidden for anti-cheat)")
    public ResponseEntity<List<QuestionResponse>> getRandomQuiz(
            @RequestParam(defaultValue = "5") int count,
            @RequestParam(required = false) String category) {
        List<QuestionResponse> questions = quizService.getRandomQuiz(count, category);
        return ResponseEntity.ok(questions);
    }

    @PostMapping("/submit")
    @Operation(summary = "Submit quiz answers for server-side evaluation, scoring, and saving results")
    public ResponseEntity<QuizResultResponse> submitQuiz(@Valid @RequestBody QuizSubmitRequest request) {
        QuizResultResponse result = quizService.submitQuiz(request);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/categories")
    @Operation(summary = "Get available categories for quiz session")
    public ResponseEntity<List<String>> getCategories() {
        return ResponseEntity.ok(questionService.getAllCategories());
    }
}
