package com.flowpilot.productivity;

import com.flowpilot.identity.CurrentUser;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/productivity")
class ProductivityController {
    private final ProductivityService productivity;
    private final CurrentUser currentUser;

    ProductivityController(ProductivityService productivity, CurrentUser currentUser) {
        this.productivity = productivity;
        this.currentUser = currentUser;
    }

    @GetMapping
    ProductivitySnapshot getAll() { return productivity.snapshot(currentUser.id()); }

    @PostMapping("/tasks")
    TaskResponse createTask(@Valid @RequestBody CreateTaskRequest request) {
        return productivity.createTask(request);
    }

    @PatchMapping("/tasks/{id}/status")
    TaskResponse updateStatus(@PathVariable UUID id, @Valid @RequestBody UpdateTaskStatusRequest request) {
        return productivity.updateTaskStatus(id, request);
    }

    @PatchMapping("/tasks/{id}/focus")
    TaskResponse setFocus(@PathVariable UUID id, @Valid @RequestBody SetFocusRequest request) {
        return productivity.setFocus(id, request);
    }

    @PostMapping("/goals")
    GoalResponse createGoal(@Valid @RequestBody CreateGoalRequest request) {
        return productivity.createGoal(request);
    }

    @PostMapping("/habits")
    HabitResponse createHabit(@Valid @RequestBody CreateHabitRequest request) {
        return productivity.createHabit(request);
    }

    @PatchMapping("/habits/{id}/toggle")
    HabitResponse toggleHabit(@PathVariable UUID id) { return productivity.toggleHabit(id); }
}

record CreateTaskRequest(@NotBlank @Size(max = 180) String title, @Size(max = 4000) String description,
                         @NotNull Priority priority, LocalDate dueDate) {}
record UpdateTaskStatusRequest(@NotNull TaskStatus status) {}
record SetFocusRequest(@NotNull @Min(1) @Max(3) Short position) {}
record CreateGoalRequest(@NotBlank @Size(max = 180) String title, @Size(max = 4000) String description,
                         LocalDate targetDate) {}
record CreateHabitRequest(@NotBlank @Size(max = 120) String title, @NotBlank @Size(max = 40) String icon) {}

record TaskResponse(UUID id, String title, String description, TaskStatus status, Priority priority,
                    LocalDate dueDate, Short focusPosition, Instant completedAt) {
    static TaskResponse from(PersonalTask task) {
        return new TaskResponse(task.getId(), task.getTitle(), task.getDescription(), task.getStatus(),
                task.getPriority(), task.getDueDate(), task.getFocusPosition(), task.getCompletedAt());
    }
}
record GoalResponse(UUID id, String title, String description, String status, int progress, LocalDate targetDate) {
    static GoalResponse from(Goal goal) {
        return new GoalResponse(goal.getId(), goal.getTitle(), goal.getDescription(), goal.getStatus(),
                goal.getProgress(), goal.getTargetDate());
    }
}
record HabitResponse(UUID id, String title, String icon, int streak, boolean completedToday) {
    static HabitResponse from(Habit habit) {
        return new HabitResponse(habit.getId(), habit.getTitle(), habit.getIcon(),
                habit.getStreak(), habit.isCompletedToday());
    }
}

