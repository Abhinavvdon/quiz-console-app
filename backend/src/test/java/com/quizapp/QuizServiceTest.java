package com.quizapp;

import com.quizapp.dto.QuestionResponse;
import com.quizapp.dto.QuizAnswerSubmission;
import com.quizapp.dto.QuizResultResponse;
import com.quizapp.dto.QuizSubmitRequest;
import com.quizapp.model.Question;
import com.quizapp.repository.QuestionRepository;
import com.quizapp.service.QuizService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class QuizServiceTest {

    @Autowired
    private QuizService quizService;

    @Autowired
    private QuestionRepository questionRepository;

    @Test
    void testGetRandomQuizReturnsRequestedCount() {
        List<QuestionResponse> questions = quizService.getRandomQuiz(5, null);
        assertNotNull(questions);
        assertEquals(5, questions.size());
        // Verify response does not leak correct answer (QuestionResponse doesn't have getAnswer())
        for (QuestionResponse q : questions) {
            assertNotNull(q.getQuestionText());
            assertNotNull(q.getOpt1());
            assertNotNull(q.getOpt2());
        }
    }

    @Test
    void testSubmitQuizEvaluation() {
        List<Question> seeded = questionRepository.findAll();
        assertFalse(seeded.isEmpty());

        Question q1 = seeded.get(0);
        Question q2 = seeded.get(1);

        QuizSubmitRequest submitRequest = new QuizSubmitRequest(
                "TestPlayer",
                "Data Structures",
                25,
                Arrays.asList(
                        new QuizAnswerSubmission(q1.getId(), q1.getAnswer()), // correct
                        new QuizAnswerSubmission(q2.getId(), "WrongAnswer123") // incorrect
                )
        );

        QuizResultResponse result = quizService.submitQuiz(submitRequest);

        assertNotNull(result);
        assertEquals(1, result.getScore());
        assertEquals(2, result.getTotalQuestions());
        assertEquals(50.0, result.getPercentage());
        assertEquals("C", result.getGrade());
        assertEquals(2, result.getEvaluations().size());
        assertTrue(result.getEvaluations().get(0).isCorrect());
        assertFalse(result.getEvaluations().get(1).isCorrect());
    }
}
