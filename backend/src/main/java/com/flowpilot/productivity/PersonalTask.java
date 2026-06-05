package com.flowpilot.productivity;

import com.flowpilot.shared.domain.AuditedEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Getter
@Entity
@Table(name = "personal_tasks")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
class PersonalTask extends AuditedEntity {
    @Id
    private UUID id;
    @Column(nullable = false)
    private UUID userId;
    @Column(nullable = false, length = 180)
    private String title;
    @Column(columnDefinition = "text")
    private String description;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private TaskStatus status;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Priority priority;
    private LocalDate dueDate;
    private Short focusPosition;
    private Instant completedAt;

    PersonalTask(UUID userId, String title, String description, Priority priority, LocalDate dueDate) {
        this.id = UUID.randomUUID();
        this.userId = userId;
        this.title = title.trim();
        this.description = description;
        this.status = TaskStatus.TODO;
        this.priority = priority;
        this.dueDate = dueDate;
    }

    void updateStatus(TaskStatus next) {
        status = next;
        completedAt = next == TaskStatus.DONE ? Instant.now() : null;
    }

    void setFocusPosition(Short position) {
        focusPosition = position;
    }
}

enum TaskStatus { TODO, IN_PROGRESS, DONE }
enum Priority { LOW, MEDIUM, HIGH, URGENT }

