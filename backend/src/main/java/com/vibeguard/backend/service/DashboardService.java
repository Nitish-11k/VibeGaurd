package com.vibeguard.backend.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.vibeguard.backend.dto.FindingDTO;
import com.vibeguard.backend.dto.OrgUsageDTO;
import com.vibeguard.backend.dto.RiskReportDTO;
import com.vibeguard.backend.model.Org;
import com.vibeguard.backend.model.PullRequest;
import com.vibeguard.backend.model.Repo;
import com.vibeguard.backend.repository.OrgRepository;
import com.vibeguard.backend.repository.PullRequestRepository;
import com.vibeguard.backend.repository.RepoRepository;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
public class DashboardService {

    private final RepoRepository repoRepository;
    private final PullRequestRepository pullRequestRepository;
    private final OrgRepository orgRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public DashboardService(RepoRepository repoRepository,
                            PullRequestRepository pullRequestRepository,
                            OrgRepository orgRepository) {
        this.repoRepository = repoRepository;
        this.pullRequestRepository = pullRequestRepository;
        this.orgRepository = orgRepository;
    }

    public Map<String, Object> getDashboardData() {
        List<Repo> repos = repoRepository.findAll();
        List<Map<String, Object>> repoList = new ArrayList<>();

        for (Repo repo : repos) {
            Map<String, Object> rMap = new HashMap<>();
            rMap.put("id", repo.getId());
            rMap.put("name", repo.getName());
            rMap.put("language", repo.getLanguage());
            rMap.put("baselineCoverage", repo.getBaselineCoverage());
            rMap.put("baselineMutationScore", repo.getBaselineMutationScore());
            rMap.put("riskBlockThreshold", repo.getRiskBlockThreshold());
            rMap.put("flagOnly", repo.getFlagOnly());

            List<PullRequest> prs = pullRequestRepository.findByRepoIdOrderByCreatedAtDesc(repo.getId());
            
            // Risk trend sparkline points
            List<Integer> sparkline = prs.stream().map(PullRequest::getRiskScore).toList();
            if (sparkline.isEmpty()) {
                sparkline = List.of(15, 22, 18, 45, 82);
            }
            rMap.put("riskTrend", sparkline);

            // Recent flagged PR
            Optional<PullRequest> recentPr = prs.stream().filter(p -> !"PASSED".equals(p.getStatus())).findFirst();
            if (recentPr.isPresent()) {
                PullRequest pr = recentPr.get();
                Map<String, Object> prSummary = new HashMap<>();
                prSummary.put("prId", pr.getId());
                prSummary.put("prNumber", pr.getGithubPrNumber());
                prSummary.put("title", pr.getTitle());
                prSummary.put("status", pr.getStatus());
                prSummary.put("riskScore", pr.getRiskScore());
                prSummary.put("author", pr.getAuthor());
                rMap.put("recentFlaggedPr", prSummary);
            } else {
                rMap.put("recentFlaggedPr", null);
            }

            repoList.add(rMap);
        }

        List<PullRequest> allRecentPrs = pullRequestRepository.findTop10ByOrderByCreatedAtDesc();
        List<RiskReportDTO> recentReports = allRecentPrs.stream().map(this::toRiskReportDTO).toList();

        Map<String, Object> dashboard = new HashMap<>();
        dashboard.put("repos", repoList);
        dashboard.put("recentPrs", recentReports);
        dashboard.put("totalRepos", repos.size());
        dashboard.put("totalFlaggedThisMonth", pullRequestRepository.findByStatusOrderByCreatedAtDesc("BLOCKED").size() + pullRequestRepository.findByStatusOrderByCreatedAtDesc("FLAGGED").size());

        return dashboard;
    }

    public OrgUsageDTO getOrgUsage() {
        Org org = orgRepository.findAll().stream().findFirst()
                .orElse(new Org("Acme Engineering Inc.", "Scale Tier", "gh-inst-9921"));

        OrgUsageDTO dto = new OrgUsageDTO();
        dto.setOrgId(org.getId() != null ? org.getId() : 1L);
        dto.setOrgName(org.getName());
        dto.setPlanTier(org.getPlanTier());
        dto.setActiveSeats(48);
        dto.setMaxSeats(100);
        dto.setPrScansThisMonth(642);
        dto.setMonthlyScanQuota(2000);
        dto.setHighRiskPrsBlocked(34);
        return dto;
    }

    public RiskReportDTO getPullRequestDetail(Long prId) {
        PullRequest pr = pullRequestRepository.findById(prId).orElseThrow();
        return toRiskReportDTO(pr);
    }

    private RiskReportDTO toRiskReportDTO(PullRequest pr) {
        Repo repo = repoRepository.findById(pr.getRepoId()).orElse(null);
        RiskReportDTO dto = new RiskReportDTO();
        dto.setPrId(pr.getId());
        dto.setRepoId(pr.getRepoId());
        dto.setRepoName(repo != null ? repo.getName() : "repo-" + pr.getRepoId());
        dto.setPrNumber(pr.getGithubPrNumber());
        dto.setTitle(pr.getTitle());
        dto.setAuthor(pr.getAuthor());
        dto.setStatus(pr.getStatus());
        dto.setRiskScore(pr.getRiskScore());
        dto.setAdditions(pr.getAdditions());
        dto.setDeletions(pr.getDeletions());
        dto.setChangedFiles(pr.getChangedFiles());
        dto.setCreatedAt(pr.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        dto.setMutationScore(repo != null ? repo.getBaselineMutationScore() : 82.0);
        dto.setCoverageBaseline(repo != null ? repo.getBaselineCoverage() : 88.0);

        List<FindingDTO> findings = new ArrayList<>();
        if (pr.getFindingsJson() != null && !pr.getFindingsJson().isEmpty()) {
            try {
                FindingDTO[] arr = objectMapper.readValue(pr.getFindingsJson(), FindingDTO[].class);
                findings = List.of(arr);
            } catch (Exception e) {
                // ignore
            }
        }
        dto.setFindings(findings);
        return dto;
    }
}
