package com.flowpilot.productivity;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

interface PersonalTaskRepository extends JpaRepository<PersonalTask, UUID> {
    List<PersonalTask> findAllByUserIdOrderByCreatedAtDesc(UUID userId);
    Optional<PersonalTask> findByIdAndUserId(UUID id, UUID userId);
    long countByUserIdAndStatus(UUID userId, TaskStatus status);
}

interface GoalRepository extends JpaRepository<Goal, UUID> {
    List<Goal> findAllByUserIdOrderByCreatedAtDesc(UUID userId);
}

interface HabitRepository extends JpaRepository<Habit, UUID> {
    List<Habit> findAllByUserIdAndActiveTrueOrderByCreatedAtAsc(UUID userId);
    Optional<Habit> findByIdAndUserId(UUID id, UUID userId);
}

