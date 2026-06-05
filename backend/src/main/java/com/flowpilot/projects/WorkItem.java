package com.flowpilot.projects;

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
@Table(name = "work_items")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
class WorkItem extends AuditedEntity {
    @Id private UUID id;
    @Column(nullable = false) private UUID projectId;
    @Column(nullable = false) private int sequenceNumber;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private WorkItemType type;
    @Column(nullable = false, length = 200) private String title;
    @Column(columnDefinition = "text") private String description;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 30) private WorkItemStatus status;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 20) private WorkPriority priority;
    private Integer estimatePoints;
    @Column(nullable = false) private int rankOrder;
    private LocalDate dueDate;
    private Instant completedAt;

    WorkItem(UUID projectId, int sequenceNumber, WorkItemType type, String title, String description,
             WorkPriority priority, Integer estimatePoints, LocalDate dueDate) {
        this.id = UUID.randomUUID();
        this.projectId = projectId;
        this.sequenceNumber = sequenceNumber;
        this.type = type;
        this.title = title.trim();
        this.description = description;
        this.status = WorkItemStatus.TODO;
        this.priority = priority;
        this.estimatePoints = estimatePoints;
        this.dueDate = dueDate;
    }

    void move(WorkItemStatus next, int rank) {
        status = next;
        rankOrder = rank;
        completedAt = next == WorkItemStatus.DONE ? Instant.now() : null;
    }
}

enum WorkItemType { EPIC, FEATURE, TASK, BUG }
enum WorkItemStatus { TODO, IN_PROGRESS, REVIEW, DONE }
enum WorkPriority { LOW, MEDIUM, HIGH, URGENT }

