package com.quizapp.service;

import com.quizapp.dto.QuestionCreateRequest;
import com.quizapp.dto.QuestionResponse;
import com.quizapp.exception.ResourceNotFoundException;
import com.quizapp.model.Question;
import com.quizapp.repository.QuestionRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class QuestionService {

    private final QuestionRepository questionRepository;

    public QuestionService(QuestionRepository questionRepository) {
        this.questionRepository = questionRepository;
    }

    public List<Question> getAllQuestions() {
        return questionRepository.findAll();
    }

    public Question getQuestionById(Long id) {
        return questionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found with id: " + id));
    }

    public Question createQuestion(QuestionCreateRequest req) {
        Question q = new Question();
        copyProperties(req, q);
        return questionRepository.save(q);
    }

    public Question updateQuestion(Long id, QuestionCreateRequest req) {
        Question q = getQuestionById(id);
        copyProperties(req, q);
        return questionRepository.save(q);
    }

    public void deleteQuestion(Long id) {
        if (!questionRepository.existsById(id)) {
            throw new ResourceNotFoundException("Question not found with id: " + id);
        }
        questionRepository.deleteById(id);
    }

    public List<String> getAllCategories() {
        return questionRepository.findDistinctCategories();
    }

    public List<Question> getQuestionsByCategory(String category) {
        if (category == null || category.isBlank() || category.equalsIgnoreCase("all")) {
            return questionRepository.findAll();
        }
        return questionRepository.findByCategoryIgnoreCase(category);
    }

    public QuestionResponse toResponse(Question q) {
        return new QuestionResponse(
                q.getId(),
                q.getQuestionText(),
                q.getOpt1(),
                q.getOpt2(),
                q.getOpt3(),
                q.getOpt4(),
                q.getCategory(),
                q.getDifficulty()
        );
    }

    private void copyProperties(QuestionCreateRequest src, Question dest) {
        dest.setQuestionText(src.getQuestionText());
        dest.setOpt1(src.getOpt1());
        dest.setOpt2(src.getOpt2());
        dest.setOpt3(src.getOpt3());
        dest.setOpt4(src.getOpt4());
        dest.setAnswer(src.getAnswer());
        dest.setCategory(src.getCategory());
        dest.setDifficulty(src.getDifficulty());
        dest.setExplanation(src.getExplanation());
    }
}
