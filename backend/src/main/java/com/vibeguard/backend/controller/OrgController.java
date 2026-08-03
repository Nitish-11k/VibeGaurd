package com.vibeguard.backend.controller;

import com.vibeguard.backend.dto.OrgUsageDTO;
import com.vibeguard.backend.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/org")
public class OrgController {

    private final DashboardService dashboardService;

    public OrgController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public ResponseEntity<OrgUsageDTO> getOrgUsage() {
        return ResponseEntity.ok(dashboardService.getOrgUsage());
    }
}
