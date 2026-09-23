package com.quizapp.controller;

import com.quizapp.dto.LeaderboardEntry;
import com.quizapp.dto.QuizStats;
import com.quizapp.service.LeaderboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaderboard")
@CrossOrigin(origins = "*")
@Tag(name = "Leaderboard", description = "Endpoints for top scores and quiz analytics")
public class LeaderboardController {

    private final LeaderboardService leaderboardService;

    public LeaderboardController(LeaderboardService leaderboardService) {
        this.leaderboardService = leaderboardService;
    }

    @GetMapping
    @Operation(summary = "Get top 10 leaderboard entries")
    public ResponseEntity<List<LeaderboardEntry>> getLeaderboard(@RequestParam(required = false) String category) {
        return ResponseEntity.ok(leaderboardService.getLeaderboard(category));
    }

    @GetMapping("/stats")
    @Operation(summary = "Get overall quiz application statistics")
    public ResponseEntity<QuizStats> getStats() {
        return ResponseEntity.ok(leaderboardService.getStats());
    }
}
