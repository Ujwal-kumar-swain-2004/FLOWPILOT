package com.flowpilot.productivity;

import com.flowpilot.identity.CurrentUser;
import com.flowpilot.shared.error.NotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class ProductivityService {
    private final PersonalTaskRepository tasks;
    private final GoalRepository goals;
    private final HabitRepository habits;
    private final CurrentUser currentUser;

    ProductivityService(PersonalTaskRepository tasks, GoalRepository goals, HabitRepository habits,
                        CurrentUser currentUser) {
        this.tasks = tasks;
        this.goals = goals;
        this.habits = habits;
        this.currentUser = currentUser;
    }

    public ProductivitySnapshot snapshot(UUID userId) {
        return new ProductivitySnapshot(
                tasks.findAllByUserIdOrderByCreatedAtDesc(userId).stream().map(TaskResponse::from).toList(),
                goals.findAllByUserIdOrderByCreatedAtDesc(userId).stream().map(GoalResponse::from).toList(),
                habits.findAllByUserIdAndActiveTrueOrderByCreatedAtAsc(userId).stream().map(HabitResponse::from).toList());
    }

    @Transactional
    TaskResponse createTask(CreateTaskRequest request) {
        PersonalTask task = new PersonalTask(currentUser.id(), request.title(), request.description(),
                request.priority(), request.dueDate());
        return TaskResponse.from(tasks.save(task));
    }

    @Transactional
    TaskResponse updateTaskStatus(UUID id, UpdateTaskStatusRequest request) {
        PersonalTask task = tasks.findByIdAndUserId(id, currentUser.id())
                .orElseThrow(() -> new NotFoundException("Task not found."));
        task.updateStatus(request.status());
        return TaskResponse.from(task);
    }

    @Transactional
    TaskResponse setFocus(UUID id, SetFocusRequest request) {
        if (request.position() < 1 || request.position() > 3) {
            throw new IllegalArgumentException("Focus position must be between 1 and 3.");
        }
        PersonalTask task = tasks.findByIdAndUserId(id, currentUser.id())
                .orElseThrow(() -> new NotFoundException("Task not found."));
        tasks.findAllByUserIdOrderByCreatedAtDesc(currentUser.id()).stream()
                .filter(candidate -> request.position().equals(candidate.getFocusPosition()))
                .forEach(candidate -> candidate.setFocusPosition(null));
        task.setFocusPosition(request.position());
        return TaskResponse.from(task);
    }

    @Transactional
    GoalResponse createGoal(CreateGoalRequest request) {
        return GoalResponse.from(goals.save(new Goal(currentUser.id(), request.title(),
                request.description(), request.targetDate())));
    }

    @Transactional
    HabitResponse createHabit(CreateHabitRequest request) {
        return HabitResponse.from(habits.save(new Habit(currentUser.id(), request.title(), request.icon())));
    }

    @Transactional
    HabitResponse toggleHabit(UUID id) {
        Habit habit = habits.findByIdAndUserId(id, currentUser.id())
                .orElseThrow(() -> new NotFoundException("Habit not found."));
        habit.toggle();
        return HabitResponse.from(habit);
    }
}

record ProductivitySnapshot(List<TaskResponse> tasks, List<GoalResponse> goals, List<HabitResponse> habits) {}

