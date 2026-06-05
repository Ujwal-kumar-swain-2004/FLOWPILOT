package com.flowpilot.projects;

import com.flowpilot.identity.CurrentUser;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/projects")
class ProjectController {
    private final ProjectService projectService;
    private final CurrentUser currentUser;

    ProjectController(ProjectService projectService, CurrentUser currentUser) {
        this.projectService = projectService;
        this.currentUser = currentUser;
    }

    @GetMapping
    List<ProjectResponse> list() { return projectService.list(currentUser.id()); }

    @PostMapping
    ProjectResponse create(@Valid @RequestBody CreateProjectRequest request) {
        return projectService.create(request);
    }

    @GetMapping("/{projectId}/board")
    List<WorkItemResponse> board(@PathVariable UUID projectId) {
        return projectService.board(projectId);
    }

    @PostMapping("/{projectId}/work-items")
    WorkItemResponse createWorkItem(@PathVariable UUID projectId,
                                    @Valid @RequestBody CreateWorkItemRequest request) {
        return projectService.createWorkItem(projectId, request);
    }

    @PatchMapping("/{projectId}/work-items/{itemId}/move")
    WorkItemResponse move(@PathVariable UUID projectId, @PathVariable UUID itemId,
                          @Valid @RequestBody MoveWorkItemRequest request) {
        return projectService.moveWorkItem(projectId, itemId, request);
    }
}

record CreateProjectRequest(@NotBlank @Size(min = 2, max = 8) @Pattern(regexp = "[A-Za-z0-9]+") String key,
                            @NotBlank @Size(max = 120) String name, @Size(max = 4000) String description,
                            @NotBlank @Pattern(regexp = "^#[0-9a-fA-F]{6}$") String color,
                            LocalDate targetDate) {}
record CreateWorkItemRequest(@NotNull WorkItemType type, @NotBlank @Size(max = 200) String title,
                             @Size(max = 8000) String description, @NotNull WorkPriority priority,
                             @Min(1) @Max(100) Integer estimatePoints, LocalDate dueDate) {}
record MoveWorkItemRequest(@NotNull WorkItemStatus status, @Min(0) int rank) {}

record ProjectResponse(UUID id, String key, String name, String description, ProjectStatus status,
                       String color, LocalDate targetDate, int progress) {
    static ProjectResponse from(Project project, int progress) {
        return new ProjectResponse(project.getId(), project.getKey(), project.getName(), project.getDescription(),
                project.getStatus(), project.getColor(), project.getTargetDate(), progress);
    }
}
record WorkItemResponse(UUID id, UUID projectId, int sequenceNumber, WorkItemType type, String title,
                        String description, WorkItemStatus status, WorkPriority priority,
                        Integer estimatePoints, LocalDate dueDate, Instant completedAt) {
    static WorkItemResponse from(WorkItem item) {
        return new WorkItemResponse(item.getId(), item.getProjectId(), item.getSequenceNumber(), item.getType(),
                item.getTitle(), item.getDescription(), item.getStatus(), item.getPriority(),
                item.getEstimatePoints(), item.getDueDate(), item.getCompletedAt());
    }
}

