package com.flowpilot.projects;

import com.flowpilot.shared.domain.AuditedEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.UUID;

@Getter
@Entity
@Table(name = "projects")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
class Project extends AuditedEntity {
    @Id private UUID id;
    @Column(nullable = false) private UUID userId;
    @Column(name = "project_key", nullable = false, length = 8) private String key;
    @Column(nullable = false, length = 120) private String name;
    @Column(columnDefinition = "text") private String description;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 30) private ProjectStatus status;
    @Column(nullable = false, length = 12) private String color;
    private LocalDate targetDate;

    Project(UUID userId, String key, String name, String description, String color, LocalDate targetDate) {
        this.id = UUID.randomUUID();
        this.userId = userId;
        this.key = key.trim().toUpperCase();
        this.name = name.trim();
        this.description = description;
        this.status = ProjectStatus.ACTIVE;
        this.color = color;
        this.targetDate = targetDate;
    }
}

enum ProjectStatus { PLANNING, ACTIVE, ON_HOLD, COMPLETED, ARCHIVED }

