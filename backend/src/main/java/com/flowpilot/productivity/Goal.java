package com.flowpilot.productivity;

import com.flowpilot.shared.domain.AuditedEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.UUID;

@Getter
@Entity
@Table(name = "goals")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
class Goal extends AuditedEntity {
    @Id private UUID id;
    @Column(nullable = false) private UUID userId;
    @Column(nullable = false, length = 180) private String title;
    @Column(columnDefinition = "text") private String description;
    @Column(nullable = false, length = 30) private String status;
    @Column(nullable = false) private int progress;
    private LocalDate targetDate;

    Goal(UUID userId, String title, String description, LocalDate targetDate) {
        this.id = UUID.randomUUID();
        this.userId = userId;
        this.title = title.trim();
        this.description = description;
        this.status = "ACTIVE";
        this.progress = 0;
        this.targetDate = targetDate;
    }
}

