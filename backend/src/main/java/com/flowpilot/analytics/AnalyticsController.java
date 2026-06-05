package com.flowpilot.analytics;

import com.flowpilot.identity.CurrentUser;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/analytics")
class AnalyticsController {
    private final JdbcClient jdbc;
    private final CurrentUser currentUser;

    AnalyticsController(JdbcClient jdbc, CurrentUser currentUser) {
        this.jdbc = jdbc;
        this.currentUser = currentUser;
    }

    @GetMapping("/overview")
    AnalyticsOverview overview() {
        UUID userId = currentUser.id();
        int completedTasks = count("""
                SELECT COUNT(*) FROM personal_tasks
                WHERE user_id = :userId AND status = 'DONE'
                """, userId);
        int totalTasks = count("SELECT COUNT(*) FROM personal_tasks WHERE user_id = :userId", userId);
        int activeProjects = count("""
                SELECT COUNT(*) FROM projects
                WHERE user_id = :userId AND status = 'ACTIVE'
                """, userId);
        int completedWork = count("""
                SELECT COUNT(*) FROM work_items wi
                JOIN projects p ON p.id = wi.project_id
                WHERE p.user_id = :userId AND wi.status = 'DONE'
                """, userId);
        int totalWork = count("""
                SELECT COUNT(*) FROM work_items wi
                JOIN projects p ON p.id = wi.project_id
                WHERE p.user_id = :userId
                """, userId);
        int score = totalTasks + totalWork == 0 ? 0 :
                (int) Math.round((completedTasks + completedWork) * 100d / (totalTasks + totalWork));

        List<TrendPoint> trend = jdbc.sql("""
                SELECT CAST(completed_at AS date) AS day, COUNT(*) AS completed
                FROM personal_tasks
                WHERE user_id = :userId AND completed_at >= CURRENT_DATE - INTERVAL '6 days'
                GROUP BY CAST(completed_at AS date)
                ORDER BY day
                """)
                .param("userId", userId)
                .query((rs, rowNum) -> new TrendPoint(rs.getObject("day", LocalDate.class), rs.getInt("completed")))
                .list();

        return new AnalyticsOverview(score, activeProjects, completedTasks + completedWork,
                totalTasks + totalWork, trend, score, Map.of(
                "focus", Math.min(100, score + 8),
                "consistency", Math.max(0, score - 6),
                "delivery", score));
    }

    private int count(String sql, UUID userId) {
        return jdbc.sql(sql).param("userId", userId).query(Integer.class).single();
    }
}

record AnalyticsOverview(int productivityScore, int activeProjects, int completedItems,
                         int totalItems, List<TrendPoint> completionTrend,
                         int goalCompletionRate, Map<String, Integer> scoreBreakdown) {}
record TrendPoint(LocalDate date, int completed) {}

