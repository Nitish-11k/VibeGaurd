package com.vibeguard.backend.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.vibeguard.backend.dto.FindingDTO;
import com.vibeguard.backend.model.Finding;
import com.vibeguard.backend.model.Org;
import com.vibeguard.backend.model.PullRequest;
import com.vibeguard.backend.model.Repo;
import com.vibeguard.backend.repository.FindingRepository;
import com.vibeguard.backend.repository.OrgRepository;
import com.vibeguard.backend.repository.PullRequestRepository;
import com.vibeguard.backend.repository.RepoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializerService implements CommandLineRunner {

    private final OrgRepository orgRepository;
    private final RepoRepository repoRepository;
    private final PullRequestRepository pullRequestRepository;
    private final FindingRepository findingRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public DataInitializerService(OrgRepository orgRepository,
                                  RepoRepository repoRepository,
                                  PullRequestRepository pullRequestRepository,
                                  FindingRepository findingRepository) {
        this.orgRepository = orgRepository;
        this.repoRepository = repoRepository;
        this.pullRequestRepository = pullRequestRepository;
        this.findingRepository = findingRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (orgRepository.count() > 0) return;

        Org org = orgRepository.save(new Org("Acme Engineering Inc.", "Enterprise", "gh-inst-9982"));

        Repo repo1 = new Repo(org.getId(), 8912L, "vibeguard-core", 88.5, 82.0);
        repo1.setLanguage("TypeScript");
        repo1.setRiskBlockThreshold(70);
        repo1.setFlagOnly(false);

        Repo repo2 = new Repo(org.getId(), 8913L, "auth-service-java", 91.2, 85.5);
        repo2.setLanguage("Java");
        repo2.setRiskBlockThreshold(75);
        repo2.setFlagOnly(true);

        Repo repo3 = new Repo(org.getId(), 8914L, "payment-gateway", 94.0, 89.0);
        repo3.setLanguage("TypeScript");
        repo3.setRiskBlockThreshold(65);
        repo3.setFlagOnly(false);

        repoRepository.saveAll(List.of(repo1, repo2, repo3));

        // PR 1: Blocked (High Risk - SQLi & Mutation Gap)
        List<FindingDTO> findings1 = List.of(
            new FindingDTO("security", "high", "SQL Injection vulnerability via raw string concatenation on line 54 in userRepository.ts", "src/db/userRepository.ts", 54),
            new FindingDTO("mutation_gap", "high", "Mutation coverage gap: Changed files dropped mutation score by 7.2% below repo baseline (82.0%).", "src/services/authService.ts", 112),
            new FindingDTO("ungoverned_commit", "medium", "Ungoverned commit: PR adds 412 lines in single commit without linked Jira/GitHub issue.", "src/db/userRepository.ts", 1)
        );

        PullRequest pr1 = new PullRequest(repo1.getId(), 142, "Refactor user authentication & session management", "copilot-bot[bot]", "BLOCKED", 88);
        pr1.setAdditions(412);
        pr1.setDeletions(32);
        pr1.setChangedFiles(6);
        pr1.setFindingsJson(objectMapper.writeValueAsString(findings1));
        pr1 = pullRequestRepository.save(pr1);

        for (FindingDTO f : findings1) {
            findingRepository.save(new Finding(pr1.getId(), f.getType(), f.getSeverity(), f.getDescription(), f.getFile(), f.getLine()));
        }

        // PR 2: Flagged (Medium Risk - Secret & Duplication)
        List<FindingDTO> findings2 = List.of(
            new FindingDTO("security", "high", "Hardcoded API Token exposure detected in jwtStrategy.ts header definition.", "src/config/jwtStrategy.ts", 18),
            new FindingDTO("duplication", "low", "High logic similarity (87% duplicate) with existing utility module src/utils/tokenHelper.ts", "src/helpers/jwtParser.ts", 88)
        );

        PullRequest pr2 = new PullRequest(repo2.getId(), 98, "Add OAuth2 refresh token auto-rotation", "alex-dev", "FLAGGED", 62);
        pr2.setAdditions(185);
        pr2.setDeletions(14);
        pr2.setChangedFiles(3);
        pr2.setFindingsJson(objectMapper.writeValueAsString(findings2));
        pr2 = pullRequestRepository.save(pr2);

        for (FindingDTO f : findings2) {
            findingRepository.save(new Finding(pr2.getId(), f.getType(), f.getSeverity(), f.getDescription(), f.getFile(), f.getLine()));
        }

        // PR 3: Passed (Low Risk)
        List<FindingDTO> findings3 = List.of();
        PullRequest pr3 = new PullRequest(repo3.getId(), 215, "Optimize stripe webhook event processing latency", "sarah-eng", "PASSED", 14);
        pr3.setAdditions(48);
        pr3.setDeletions(12);
        pr3.setChangedFiles(2);
        pr3.setFindingsJson(objectMapper.writeValueAsString(findings3));
        pullRequestRepository.save(pr3);
    }
}
