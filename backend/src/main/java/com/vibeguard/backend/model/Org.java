package com.vibeguard.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "orgs")
public class Org {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(name = "plan_tier")
    private String planTier;

    @Column(name = "github_installation_id")
    private String githubInstallationId;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public Org() {
        this.createdAt = LocalDateTime.now();
    }

    public Org(String name, String planTier, String githubInstallationId) {
        this.name = name;
        this.planTier = planTier;
        this.githubInstallationId = githubInstallationId;
        this.createdAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getPlanTier() { return planTier; }
    public void setPlanTier(String planTier) { this.planTier = planTier; }

    public String getGithubInstallationId() { return githubInstallationId; }
    public void setGithubInstallationId(String githubInstallationId) { this.githubInstallationId = githubInstallationId; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
