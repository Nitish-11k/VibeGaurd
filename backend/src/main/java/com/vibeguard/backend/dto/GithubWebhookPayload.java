package com.vibeguard.backend.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

@JsonIgnoreProperties(ignoreUnknown = true)
public class GithubWebhookPayload {

    private String action;
    private Integer number;
    private RepositoryInfo repository;

    @JsonProperty("pull_request")
    private PullRequestInfo pullRequest;

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class RepositoryInfo {
        private Long id;
        private String name;
        @JsonProperty("full_name")
        private String fullName;

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getFullName() { return fullName; }
        public void setFullName(String fullName) { this.fullName = fullName; }
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class PullRequestInfo {
        private Integer number;
        private String title;
        private UserInfo user;
        private Integer additions;
        private Integer deletions;
        @JsonProperty("changed_files")
        private Integer changedFiles;
        private HeadInfo head;

        public Integer getNumber() { return number; }
        public void setNumber(Integer number) { this.number = number; }
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }
        public UserInfo getUser() { return user; }
        public void setUser(UserInfo user) { this.user = user; }
        public Integer getAdditions() { return additions; }
        public void setAdditions(Integer additions) { this.additions = additions; }
        public Integer getDeletions() { return deletions; }
        public void setDeletions(Integer deletions) { this.deletions = deletions; }
        public Integer getChangedFiles() { return changedFiles; }
        public void setChangedFiles(Integer changedFiles) { this.changedFiles = changedFiles; }
        public HeadInfo getHead() { return head; }
        public void setHead(HeadInfo head) { this.head = head; }
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class UserInfo {
        private String login;
        public String getLogin() { return login; }
        public void setLogin(String login) { this.login = login; }
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class HeadInfo {
        private String sha;
        public String getSha() { return sha; }
        public void setSha(String sha) { this.sha = sha; }
    }

    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }
    public Integer getNumber() { return number; }
    public void setNumber(Integer number) { this.number = number; }
    public RepositoryInfo getRepository() { return repository; }
    public void setRepository(RepositoryInfo repository) { this.repository = repository; }
    public PullRequestInfo getPullRequest() { return pullRequest; }
    public void setPullRequest(PullRequestInfo pullRequest) { this.pullRequest = pullRequest; }
}
