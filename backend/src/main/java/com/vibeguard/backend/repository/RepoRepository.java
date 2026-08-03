package com.vibeguard.backend.repository;

import com.vibeguard.backend.model.Repo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface RepoRepository extends JpaRepository<Repo, Long> {
    List<Repo> findByOrgId(Long orgId);
    Optional<Repo> findByGithubRepoId(Long githubRepoId);
    Optional<Repo> findByName(String name);
}
