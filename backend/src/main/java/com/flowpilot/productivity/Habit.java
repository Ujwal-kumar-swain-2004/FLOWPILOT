package com.flowpilot.productivity;

import com.flowpilot.shared.domain.AuditedEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Getter
@Entity
@Table(name = "habits")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
class Habit extends AuditedEntity {
    @Id private UUID id;
    @Column(nullable = false) private UUID userId;
    @Column(nullable = false, length = 120) private String title;
    @Column(nullable = false, length = 40) private String icon;
    @Column(nullable = false) private int streak;
    @Column(nullable = false) private boolean completedToday;
    @Column(nullable = false) private boolean active;

    Habit(UUID userId, String title, String icon) {
        this.id = UUID.randomUUID();
        this.userId = userId;
        this.title = title.trim();
        this.icon = icon;
        this.streak = 0;
        this.active = true;
    }

    void toggle() {
        completedToday = !completedToday;
        streak = Math.max(0, streak + (completedToday ? 1 : -1));
    }
}

