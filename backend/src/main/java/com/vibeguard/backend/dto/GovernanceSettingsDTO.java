package com.vibeguard.backend.dto;

public class GovernanceSettingsDTO {
    private Long repoId;
    private String repoName;
    private Integer riskBlockThreshold;
    private Boolean flagOnly;
    private String language; // Java | TypeScript
    private String slackWebhookUrl;

    public GovernanceSettingsDTO() {}

    public Long getRepoId() { return repoId; }
    public void setRepoId(Long repoId) { this.repoId = repoId; }

    public String getRepoName() { return repoName; }
    public void setRepoName(String repoName) { this.repoName = repoName; }

    public Integer getRiskBlockThreshold() { return riskBlockThreshold; }
    public void setRiskBlockThreshold(Integer riskBlockThreshold) { this.riskBlockThreshold = riskBlockThreshold; }

    public Boolean getFlagOnly() { return flagOnly; }
    public void setFlagOnly(Boolean flagOnly) { this.flagOnly = flagOnly; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getSlackWebhookUrl() { return slackWebhookUrl; }
    public void setSlackWebhookUrl(String slackWebhookUrl) { this.slackWebhookUrl = slackWebhookUrl; }
}
