package com.vibeguard.backend.repository;

import com.vibeguard.backend.model.Org;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface OrgRepository extends JpaRepository<Org, Long> {
    Optional<Org> findByGithubInstallationId(String githubInstallationId);
}
