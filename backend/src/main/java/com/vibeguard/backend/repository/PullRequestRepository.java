package com.vibeguard.backend.repository;

import com.vibeguard.backend.model.PullRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PullRequestRepository extends JpaRepository<PullRequest, Long> {
    List<PullRequest> findByRepoIdOrderByCreatedAtDesc(Long repoId);
    List<PullRequest> findByStatusOrderByCreatedAtDesc(String status);
    Optional<PullRequest> findByRepoIdAndGithubPrNumber(Long repoId, Integer githubPrNumber);
    List<PullRequest> findTop10ByOrderByCreatedAtDesc();
}
