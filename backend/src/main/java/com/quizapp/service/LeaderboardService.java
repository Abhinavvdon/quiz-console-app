package com.quizapp.service;

import com.quizapp.dto.LeaderboardEntry;
import com.quizapp.dto.QuizStats;
import com.quizapp.model.Question;
import com.quizapp.model.QuizAttempt;
import com.quizapp.repository.QuestionRepository;
import com.quizapp.repository.QuizAttemptRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class LeaderboardService {

    private final QuizAttemptRepository attemptRepository;
    private final QuestionRepository questionRepository;

    public LeaderboardService(QuizAttemptRepository attemptRepository, QuestionRepository questionRepository) {
        this.attemptRepository = attemptRepository;
        this.questionRepository = questionRepository;
    }

    public List<LeaderboardEntry> getLeaderboard(String category) {
        List<QuizAttempt> attempts;
        if (category != null && !category.isBlank() && !category.equalsIgnoreCase("all")) {
            attempts = attemptRepository.findTop10ByCategoryIgnoreCaseOrderByScoreDescTimeTakenSecondsAsc(category);
        } else {
            attempts = attemptRepository.findTop10ByOrderByScoreDescTimeTakenSecondsAsc();
        }

        return attempts.stream()
                .map(a -> new LeaderboardEntry(
                        a.getId(),
                        a.getPlayerName(),
                        a.getScore(),
                        a.getTotalQuestions(),
                        a.getPercentage(),
                        a.getTimeTakenSeconds(),
                        a.getCategory(),
                        a.getCompletedAt()
                ))
                .collect(Collectors.toList());
    }

    public QuizStats getStats() {
        long totalQuestions = questionRepository.count();
        long totalQuizzesTaken = attemptRepository.count();
        Double avg = attemptRepository.calculateAveragePercentage();
        double avgPercentage = avg != null ? Math.round(avg * 10.0) / 10.0 : 0.0;

        List<Question> allQuestions = questionRepository.findAll();
        Map<String, Long> byCategory = new HashMap<>();
        for (Question q : allQuestions) {
            String cat = q.getCategory() != null ? q.getCategory() : "General";
            byCategory.put(cat, byCategory.getOrDefault(cat, 0L) + 1);
        }

        return new QuizStats(totalQuestions, totalQuizzesTaken, avgPercentage, byCategory);
    }
}
