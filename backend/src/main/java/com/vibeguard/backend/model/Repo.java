package com.vibeguard.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "repos")
public class Repo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "org_id", nullable = false)
    private Long orgId;

    @Column(name = "github_repo_id")
    private Long githubRepoId;

    @Column(nullable = false)
    private String name;

    @Column(name = "baseline_coverage")
    private Double baselineCoverage;

    @Column(name = "baseline_mutation_score")
    private Double baselineMutationScore;

    @Column(name = "risk_block_threshold")
    private Integer riskBlockThreshold = 70;

    @Column(name = "flag_only")
    private Boolean flagOnly = false;

    @Column(name = "language")
    private String language = "TypeScript"; // TypeScript or Java

    @Column(name = "slack_webhook_url")
    private String slackWebhookUrl;

    public Repo() {}

    public Repo(Long orgId, Long githubRepoId, String name, Double baselineCoverage, Double baselineMutationScore) {
        this.orgId = orgId;
        this.githubRepoId = githubRepoId;
        this.name = name;
        this.baselineCoverage = baselineCoverage;
        this.baselineMutationScore = baselineMutationScore;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getOrgId() { return orgId; }
    public void setOrgId(Long orgId) { this.orgId = orgId; }

    public Long getGithubRepoId() { return githubRepoId; }
    public void setGithubRepoId(Long githubRepoId) { this.githubRepoId = githubRepoId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Double getBaselineCoverage() { return baselineCoverage; }
    public void setBaselineCoverage(Double baselineCoverage) { this.baselineCoverage = baselineCoverage; }

    public Double getBaselineMutationScore() { return baselineMutationScore; }
    public void setBaselineMutationScore(Double baselineMutationScore) { this.baselineMutationScore = baselineMutationScore; }

    public Integer getRiskBlockThreshold() { return riskBlockThreshold; }
    public void setRiskBlockThreshold(Integer riskBlockThreshold) { this.riskBlockThreshold = riskBlockThreshold; }

    public Boolean getFlagOnly() { return flagOnly; }
    public void setFlagOnly(Boolean flagOnly) { this.flagOnly = flagOnly; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getSlackWebhookUrl() { return slackWebhookUrl; }
    public void setSlackWebhookUrl(String slackWebhookUrl) { this.slackWebhookUrl = slackWebhookUrl; }
}
