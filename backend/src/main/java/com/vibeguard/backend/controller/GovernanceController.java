package com.vibeguard.backend.controller;

import com.vibeguard.backend.dto.GovernanceSettingsDTO;
import com.vibeguard.backend.service.GovernanceSettingsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/settings")
public class GovernanceController {

    private final GovernanceSettingsService settingsService;

    public GovernanceController(GovernanceSettingsService settingsService) {
        this.settingsService = settingsService;
    }

    @GetMapping
    public ResponseEntity<List<GovernanceSettingsDTO>> getSettings() {
        return ResponseEntity.ok(settingsService.getAllSettings());
    }

    @PutMapping("/{repoId}")
    public ResponseEntity<GovernanceSettingsDTO> updateSettings(
            @PathVariable Long repoId,
            @RequestBody GovernanceSettingsDTO dto) {
        return ResponseEntity.ok(settingsService.updateSettings(repoId, dto));
    }
}
