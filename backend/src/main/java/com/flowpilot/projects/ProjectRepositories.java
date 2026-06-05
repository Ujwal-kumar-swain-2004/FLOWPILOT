package com.flowpilot.projects;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

interface ProjectRepository extends JpaRepository<Project, UUID> {
    List<Project> findAllByUserIdOrderByUpdatedAtDesc(UUID userId);
    Optional<Project> findByIdAndUserId(UUID id, UUID userId);
    boolean existsByUserIdAndKeyIgnoreCase(UUID userId, String key);
}

interface WorkItemRepository extends JpaRepository<WorkItem, UUID> {
    List<WorkItem> findAllByProjectIdOrderByRankOrderAsc(UUID projectId);
    Optional<WorkItem> findByIdAndProjectId(UUID id, UUID projectId);
    long countByProjectId(UUID projectId);
    long countByProjectIdAndStatus(UUID projectId, WorkItemStatus status);
}

