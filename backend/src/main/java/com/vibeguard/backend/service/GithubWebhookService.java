package com.vibeguard.backend.service;

import com.vibeguard.backend.dto.GithubWebhookPayload;
import com.vibeguard.backend.dto.RiskReportDTO;
import com.vibeguard.backend.model.Repo;
import com.vibeguard.backend.repository.RepoRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class GithubWebhookService {

    private static final Logger log = LoggerFactory.getLogger(GithubWebhookService.class);

    private final RepoRepository repoRepository;
    private final RiskAssessmentService riskAssessmentService;

    public GithubWebhookService(RepoRepository repoRepository, RiskAssessmentService riskAssessmentService) {
        this.repoRepository = repoRepository;
        this.riskAssessmentService = riskAssessmentService;
    }

    public RiskReportDTO processWebhook(GithubWebhookPayload payload) {
        log.info("Received GitHub Webhook for PR #{}", payload.getNumber());

        String repoName = "vibeguard-core";
        Long ghRepoId = 1001L;

        if (payload.getRepository() != null) {
            if (payload.getRepository().getName() != null) repoName = payload.getRepository().getName();
            if (payload.getRepository().getId() != null) ghRepoId = payload.getRepository().getId();
        }

        final String finalRepoName = repoName;
        final Long finalGhRepoId = ghRepoId;

        Repo repo = repoRepository.findByName(repoName)
                .orElseGet(() -> repoRepository.save(new Repo(1L, finalGhRepoId, finalRepoName, 88.5, 82.0)));

        Integer prNum = payload.getNumber() != null ? payload.getNumber() : 101;
        String title = "Update authentication handler";
        String author = "developer";
        Integer additions = 220;
        Integer deletions = 45;
        Integer changedFiles = 4;

        if (payload.getPullRequest() != null) {
            if (payload.getPullRequest().getTitle() != null) title = payload.getPullRequest().getTitle();
            if (payload.getPullRequest().getUser() != null) author = payload.getPullRequest().getUser().getLogin();
            if (payload.getPullRequest().getAdditions() != null) additions = payload.getPullRequest().getAdditions();
            if (payload.getPullRequest().getDeletions() != null) deletions = payload.getPullRequest().getDeletions();
            if (payload.getPullRequest().getChangedFiles() != null) changedFiles = payload.getPullRequest().getChangedFiles();
        }

        String sampleDiff = "diff --git a/src/db/userRepository.ts b/src/db/userRepository.ts\n" +
                "+ const query = \"SELECT * FROM users WHERE email = '\" + req.body.email + \"'\";\n" +
                "+ db.query(query);\n";

        return riskAssessmentService.assessPullRequest(
                repo.getId(), prNum, title, author, additions, deletions, changedFiles, sampleDiff
        );
    }
}
