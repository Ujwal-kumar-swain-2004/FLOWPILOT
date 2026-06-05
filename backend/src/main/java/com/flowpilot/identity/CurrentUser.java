package com.flowpilot.identity;

import com.flowpilot.shared.error.NotFoundException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class CurrentUser {
    private final UserRepository users;

    CurrentUser(UserRepository users) {
        this.users = users;
    }

    public UUID id() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return (UUID) principal;
    }

    public User require() {
        return users.findById(id()).orElseThrow(() -> new NotFoundException("User not found."));
    }
}

