package com.flowpilot.projects;

import com.flowpilot.identity.CurrentUser;
import com.flowpilot.shared.error.ConflictException;
import com.flowpilot.shared.error.NotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class ProjectService {
    private final ProjectRepository projects;
    private final WorkItemRepository workItems;
    private final CurrentUser currentUser;

    ProjectService(ProjectRepository projects, WorkItemRepository workItems, CurrentUser currentUser) {
        this.projects = projects;
        this.workItems = workItems;
        this.currentUser = currentUser;
    }

    public List<ProjectResponse> list(UUID userId) {
        return projects.findAllByUserIdOrderByUpdatedAtDesc(userId).stream()
                .map(this::toResponse).toList();
    }

    @Transactional
    ProjectResponse create(CreateProjectRequest request) {
        if (projects.existsByUserIdAndKeyIgnoreCase(currentUser.id(), request.key())) {
            throw new ConflictException("A project with this key already exists.");
        }
        Project project = projects.save(new Project(currentUser.id(), request.key(), request.name(),
                request.description(), request.color(), request.targetDate()));
        return toResponse(project);
    }

    List<WorkItemResponse> board(UUID projectId) {
        requireProject(projectId);
        return workItems.findAllByProjectIdOrderByRankOrderAsc(projectId).stream()
                .map(WorkItemResponse::from).toList();
    }

    @Transactional
    WorkItemResponse createWorkItem(UUID projectId, CreateWorkItemRequest request) {
        requireProject(projectId);
        int sequence = Math.toIntExact(workItems.countByProjectId(projectId) + 1);
        WorkItem item = new WorkItem(projectId, sequence, request.type(), request.title(),
                request.description(), request.priority(), request.estimatePoints(), request.dueDate());
        return WorkItemResponse.from(workItems.save(item));
    }

    @Transactional
    WorkItemResponse moveWorkItem(UUID projectId, UUID itemId, MoveWorkItemRequest request) {
        requireProject(projectId);
        WorkItem item = workItems.findByIdAndProjectId(itemId, projectId)
                .orElseThrow(() -> new NotFoundException("Work item not found."));
        item.move(request.status(), request.rank());
        return WorkItemResponse.from(item);
    }

    private Project requireProject(UUID id) {
        return projects.findByIdAndUserId(id, currentUser.id())
                .orElseThrow(() -> new NotFoundException("Project not found."));
    }

    private ProjectResponse toResponse(Project project) {
        long total = workItems.countByProjectId(project.getId());
        long done = workItems.countByProjectIdAndStatus(project.getId(), WorkItemStatus.DONE);
        int progress = total == 0 ? 0 : (int) Math.round(done * 100d / total);
        return ProjectResponse.from(project, progress);
    }
}

