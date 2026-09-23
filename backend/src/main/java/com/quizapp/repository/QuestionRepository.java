package com.quizapp.repository;

import com.quizapp.model.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {

    List<Question> findByCategoryIgnoreCase(String category);

    List<Question> findByDifficultyIgnoreCase(String difficulty);

    List<Question> findByCategoryIgnoreCaseAndDifficultyIgnoreCase(String category, String difficulty);

    @Query("SELECT DISTINCT q.category FROM Question q ORDER BY q.category ASC")
    List<String> findDistinctCategories();

    long countByCategoryIgnoreCase(String category);
}
