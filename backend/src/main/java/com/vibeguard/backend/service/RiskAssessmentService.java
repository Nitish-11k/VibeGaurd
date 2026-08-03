package com.vibeguard.backend.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.vibeguard.backend.dto.FindingDTO;
import com.vibeguard.backend.dto.RiskReportDTO;
import com.vibeguard.backend.model.Finding;
import com.vibeguard.backend.model.PullRequest;
import com.vibeguard.backend.model.Repo;
import com.vibeguard.backend.repository.FindingRepository;
import com.vibeguard.backend.repository.PullRequestRepository;
import com.vibeguard.backend.repository.RepoRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
public class RiskAssessmentService {

    private static final Logger log = LoggerFactory.getLogger(RiskAssessmentService.class);

    private final PullRequestRepository pullRequestRepository;
    private final FindingRepository findingRepository;
    private final RepoRepository repoRepository;
    private final DeterministicCheckService deterministicCheckService;
    private final LlmReviewService llmReviewService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public RiskAssessmentService(PullRequestRepository pullRequestRepository,
                                 FindingRepository findingRepository,
                                 RepoRepository repoRepository,
                                 DeterministicCheckService deterministicCheckService,
                                 LlmReviewService llmReviewService) {
        this.pullRequestRepository = pullRequestRepository;
        this.findingRepository = findingRepository;
        this.repoRepository = repoRepository;
        this.deterministicCheckService = deterministicCheckService;
        this.llmReviewService = llmReviewService;
    }

    @Transactional
    public RiskReportDTO assessPullRequest(Long repoId, Integer prNumber, String title, String author, Integer additions, Integer deletions, Integer changedFiles, String diffContent) {
        Repo repo = repoRepository.findById(repoId)
                .orElseGet(() -> repoRepository.findAll().stream().findFirst().orElseThrow());

        List<String> pipelineLogs = new ArrayList<>();
        String timeNow = LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss"));

        pipelineLogs.add(String.format("[%s] INFO: GitHub Webhook received for PR #%d on repo: %s", timeNow, prNumber, repo.getName()));
        pipelineLogs.add(String.format("[%s] INFO: Consumer 1 (Deterministic Check) running on %d changed files...", timeNow, changedFiles != null ? changedFiles : 1));

        // Step 1: Run Deterministic Checks (Consumer 1)
        List<FindingDTO> allFindings = new ArrayList<>(
                deterministicCheckService.runDeterministicChecks(repo, title, additions, changedFiles, diffContent)
        );

        for (FindingDTO f : allFindings) {
            pipelineLogs.add(String.format("[%s] WARN: Deterministic check flagged [%s] in %s:%d - %s",
                    timeNow, f.getType(), f.getFile(), f.getLine(), f.getDescription()));
        }

        // Step 2: Run LLM Security Review (Consumer 2)
        if (!allFindings.isEmpty() || (additions != null && additions > 100)) {
            pipelineLogs.add(String.format("[%s] INFO: Consumer 2 (Claude AI Pass) analyzing diff for OWASP Top 10 vulnerabilities...", timeNow));
            List<FindingDTO> securityFindings = llmReviewService.runSecurityReview(diffContent);
            for (FindingDTO sf : securityFindings) {
                pipelineLogs.add(String.format("[%s] CRITICAL: OWASP Vulnerability [%s] detected in %s:%d - %s",
                        timeNow, sf.getSeverity().toUpperCase(), sf.getFile(), sf.getLine(), sf.getDescription()));
            }
            allFindings.addAll(securityFindings);
        }

        // Step 3: Compute Aggregated Risk Score (0-100)
        int calculatedScore = calculateRiskScore(allFindings);
        int blockThreshold = repo.getRiskBlockThreshold() != null ? repo.getRiskBlockThreshold() : 70;
        boolean flagOnly = repo.getFlagOnly() != null && repo.getFlagOnly();

        String status = "PASSED";
        if (calculatedScore >= blockThreshold) {
            status = flagOnly ? "FLAGGED" : "BLOCKED";
        } else if (calculatedScore >= 40 || !allFindings.isEmpty()) {
            status = "FLAGGED";
        }

        pipelineLogs.add(String.format("[%s] ACTION: Calculated Risk Score: %d/100 (Threshold: %d). Status: %s",
                timeNow, calculatedScore, blockThreshold, status));

        // Step 4: Persist PR and Findings in DB
        PullRequest pr = pullRequestRepository.findByRepoIdAndGithubPrNumber(repoId, prNumber)
                .orElse(new PullRequest(repoId, prNumber, title, author, status, calculatedScore));

        pr.setTitle(title != null ? title : pr.getTitle());
        pr.setAuthor(author != null ? author : pr.getAuthor());
        pr.setStatus(status);
        pr.setRiskScore(calculatedScore);
        pr.setAdditions(additions != null ? additions : pr.getAdditions());
        pr.setDeletions(deletions != null ? deletions : pr.getDeletions());
        pr.setChangedFiles(changedFiles != null ? changedFiles : pr.getChangedFiles());
        pr.setDiffContent(diffContent);

        try {
            pr.setFindingsJson(objectMapper.writeValueAsString(allFindings));
        } catch (Exception e) {
            log.error("Failed to serialize findings", e);
        }

        pr = pullRequestRepository.save(pr);

        // Clean up old findings and save new ones
        findingRepository.deleteByPrId(pr.getId());
        for (FindingDTO fDto : allFindings) {
            Finding f = new Finding(pr.getId(), fDto.getType(), fDto.getSeverity(), fDto.getDescription(), fDto.getFile(), fDto.getLine());
            findingRepository.save(f);
        }

        // Build Response DTO
        RiskReportDTO dto = new RiskReportDTO();
        dto.setPrId(pr.getId());
        dto.setRepoId(repo.getId());
        dto.setRepoName(repo.getName());
        dto.setPrNumber(pr.getGithubPrNumber());
        dto.setTitle(pr.getTitle());
        dto.setAuthor(pr.getAuthor());
        dto.setStatus(pr.getStatus());
        dto.setRiskScore(pr.getRiskScore());
        dto.setMutationScore(repo.getBaselineMutationScore());
        dto.setCoverageBaseline(repo.getBaselineCoverage());
        dto.setFindings(allFindings);
        dto.setAdditions(pr.getAdditions());
        dto.setDeletions(pr.getDeletions());
        dto.setChangedFiles(pr.getChangedFiles());
        dto.setCreatedAt(pr.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        dto.setDiffContent(diffContent);
        dto.setPipelineLogs(pipelineLogs);

        return dto;
    }

    private int calculateRiskScore(List<FindingDTO> findings) {
        if (findings == null || findings.isEmpty()) return 12;

        int score = 15;
        for (FindingDTO f : findings) {
            switch (f.getSeverity().toLowerCase()) {
                case "high" -> score += 30;
                case "medium" -> score += 18;
                case "low" -> score += 10;
            }
            if ("mutation_gap".equals(f.getType())) score += 15;
            if ("ungoverned_commit".equals(f.getType())) score += 15;
        }
        return Math.min(100, score);
    }
}
