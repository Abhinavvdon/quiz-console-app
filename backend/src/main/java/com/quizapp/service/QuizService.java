package com.quizapp.service;

import com.quizapp.dto.*;
import com.quizapp.exception.ResourceNotFoundException;
import com.quizapp.model.Question;
import com.quizapp.model.QuizAttempt;
import com.quizapp.repository.QuestionRepository;
import com.quizapp.repository.QuizAttemptRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class QuizService {

    private final QuestionRepository questionRepository;
    private final QuizAttemptRepository attemptRepository;
    private final QuestionService questionService;

    public QuizService(QuestionRepository questionRepository, QuizAttemptRepository attemptRepository, QuestionService questionService) {
        this.questionRepository = questionRepository;
        this.attemptRepository = attemptRepository;
        this.questionService = questionService;
    }

    public List<QuestionResponse> getRandomQuiz(int count, String category) {
        List<Question> pool;
        if (category != null && !category.isBlank() && !category.equalsIgnoreCase("all")) {
            pool = questionRepository.findByCategoryIgnoreCase(category);
        } else {
            pool = questionRepository.findAll();
        }

        if (pool.isEmpty()) {
            return Collections.emptyList();
        }

        List<Question> mutablePool = new ArrayList<>(pool);
        Collections.shuffle(mutablePool);

        int limit = Math.min(count <= 0 ? 5 : count, mutablePool.size());
        return mutablePool.subList(0, limit).stream()
                .map(questionService::toResponse)
                .collect(Collectors.toList());
    }

    public QuizResultResponse submitQuiz(QuizSubmitRequest request) {
        List<QuizAnswerSubmission> answers = request.getAnswers() != null ? request.getAnswers() : Collections.emptyList();
        int score = 0;
        List<QuestionEvaluation> evaluations = new ArrayList<>();

        for (QuizAnswerSubmission ans : answers) {
            Question question = questionRepository.findById(ans.getQuestionId())
                    .orElse(null);

            if (question == null) {
                continue;
            }

            String selected = ans.getSelectedOption() != null ? ans.getSelectedOption().trim() : "";
            String correct = question.getAnswer() != null ? question.getAnswer().trim() : "";
            boolean isCorrect = !selected.isEmpty() && selected.equalsIgnoreCase(correct);

            if (isCorrect) {
                score++;
            }

            evaluations.add(new QuestionEvaluation(
                    question.getId(),
                    question.getQuestionText(),
                    question.getOpt1(),
                    question.getOpt2(),
                    question.getOpt3(),
                    question.getOpt4(),
                    selected,
                    correct,
                    isCorrect,
                    question.getExplanation()
            ));
        }

        int total = evaluations.size();
        double percentage = total > 0 ? Math.round(((double) score / total) * 1000.0) / 10.0 : 0.0;
        boolean passed = percentage >= 60.0;
        String grade = calculateGrade(percentage);

        String playerName = (request.getPlayerName() != null && !request.getPlayerName().isBlank())
                ? request.getPlayerName().trim()
                : "Anonymous Challenger";
        String category = (request.getCategory() != null && !request.getCategory().isBlank())
                ? request.getCategory()
                : "General";

        QuizAttempt attempt = new QuizAttempt(
                playerName,
                score,
                total,
                percentage,
                request.getTimeTakenSeconds(),
                category,
                LocalDateTime.now()
        );
        attemptRepository.save(attempt);

        return new QuizResultResponse(
                score,
                total,
                percentage,
                passed,
                grade,
                request.getTimeTakenSeconds(),
                category,
                evaluations
        );
    }

    private String calculateGrade(double pct) {
        if (pct >= 100.0) return "S";
        if (pct >= 80.0) return "A";
        if (pct >= 60.0) return "B";
        if (pct >= 40.0) return "C";
        return "F";
    }
}
