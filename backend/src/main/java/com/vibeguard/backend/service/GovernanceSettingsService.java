package com.vibeguard.backend.service;

import com.vibeguard.backend.dto.GovernanceSettingsDTO;
import com.vibeguard.backend.model.Repo;
import com.vibeguard.backend.repository.RepoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class GovernanceSettingsService {

    private final RepoRepository repoRepository;

    public GovernanceSettingsService(RepoRepository repoRepository) {
        this.repoRepository = repoRepository;
    }

    public List<GovernanceSettingsDTO> getAllSettings() {
        return repoRepository.findAll().stream().map(repo -> {
            GovernanceSettingsDTO dto = new GovernanceSettingsDTO();
            dto.setRepoId(repo.getId());
            dto.setRepoName(repo.getName());
            dto.setRiskBlockThreshold(repo.getRiskBlockThreshold());
            dto.setFlagOnly(repo.getFlagOnly());
            dto.setLanguage(repo.getLanguage());
            dto.setSlackWebhookUrl(repo.getSlackWebhookUrl());
            return dto;
        }).collect(Collectors.toList());
    }

    @Transactional
    public GovernanceSettingsDTO updateSettings(Long repoId, GovernanceSettingsDTO updated) {
        Repo repo = repoRepository.findById(repoId).orElseThrow();
        if (updated.getRiskBlockThreshold() != null) repo.setRiskBlockThreshold(updated.getRiskBlockThreshold());
        if (updated.getFlagOnly() != null) repo.setFlagOnly(updated.getFlagOnly());
        if (updated.getLanguage() != null) repo.setLanguage(updated.getLanguage());
        if (updated.getSlackWebhookUrl() != null) repo.setSlackWebhookUrl(updated.getSlackWebhookUrl());

        repo = repoRepository.save(repo);

        GovernanceSettingsDTO dto = new GovernanceSettingsDTO();
        dto.setRepoId(repo.getId());
        dto.setRepoName(repo.getName());
        dto.setRiskBlockThreshold(repo.getRiskBlockThreshold());
        dto.setFlagOnly(repo.getFlagOnly());
        dto.setLanguage(repo.getLanguage());
        dto.setSlackWebhookUrl(repo.getSlackWebhookUrl());
        return dto;
    }
}
