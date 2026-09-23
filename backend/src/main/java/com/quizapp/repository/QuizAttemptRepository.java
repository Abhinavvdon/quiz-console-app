package com.quizapp.repository;

import com.quizapp.model.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {

    List<QuizAttempt> findTop10ByOrderByScoreDescTimeTakenSecondsAsc();

    List<QuizAttempt> findTop10ByCategoryIgnoreCaseOrderByScoreDescTimeTakenSecondsAsc(String category);

    @Query("SELECT COALESCE(AVG(q.percentage), 0.0) FROM QuizAttempt q")
    Double calculateAveragePercentage();
}
