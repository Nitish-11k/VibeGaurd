package com.vibeguard.backend.repository;

import com.vibeguard.backend.model.Finding;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FindingRepository extends JpaRepository<Finding, Long> {
    List<Finding> findByPrId(Long prId);
    void deleteByPrId(Long prId);
}
