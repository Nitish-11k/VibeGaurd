package com.vibeguard.backend.dto;

import java.util.List;

public class RiskReportDTO {
    private Long prId;
    private Long repoId;
    private String repoName;
    private Integer prNumber;
    private String title;
    private String author;
    private String status; // PASSED, FLAGGED, BLOCKED
    private Integer riskScore; // 0-100
    private Double mutationScore;
    private Double coverageBaseline;
    private List<FindingDTO> findings;
    private Integer additions;
    private Integer deletions;
    private Integer changedFiles;
    private String createdAt;
    private String diffContent;
    private List<String> pipelineLogs;

    public RiskReportDTO() {}

    // Getters and Setters
    public Long getPrId() { return prId; }
    public void setPrId(Long prId) { this.prId = prId; }

    public Long getRepoId() { return repoId; }
    public void setRepoId(Long repoId) { this.repoId = repoId; }

    public String getRepoName() { return repoName; }
    public void setRepoName(String repoName) { this.repoName = repoName; }

    public Integer getPrNumber() { return prNumber; }
    public void setPrNumber(Integer prNumber) { this.prNumber = prNumber; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Integer getRiskScore() { return riskScore; }
    public void setRiskScore(Integer riskScore) { this.riskScore = riskScore; }

    public Double getMutationScore() { return mutationScore; }
    public void setMutationScore(Double mutationScore) { this.mutationScore = mutationScore; }

    public Double getCoverageBaseline() { return coverageBaseline; }
    public void setCoverageBaseline(Double coverageBaseline) { this.coverageBaseline = coverageBaseline; }

    public List<FindingDTO> getFindings() { return findings; }
    public void setFindings(List<FindingDTO> findings) { this.findings = findings; }

    public Integer getAdditions() { return additions; }
    public void setAdditions(Integer additions) { this.additions = additions; }

    public Integer getDeletions() { return deletions; }
    public void setDeletions(Integer deletions) { this.deletions = deletions; }

    public Integer getChangedFiles() { return changedFiles; }
    public void setChangedFiles(Integer changedFiles) { this.changedFiles = changedFiles; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }

    public String getDiffContent() { return diffContent; }
    public void setDiffContent(String diffContent) { this.diffContent = diffContent; }

    public List<String> getPipelineLogs() { return pipelineLogs; }
    public void setPipelineLogs(List<String> pipelineLogs) { this.pipelineLogs = pipelineLogs; }
}
