package com.vibeguard.backend.controller;

import com.vibeguard.backend.dto.RiskReportDTO;
import com.vibeguard.backend.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/pull-requests")
public class PullRequestController {

    private final DashboardService dashboardService;

    public PullRequestController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<RiskReportDTO> getPullRequestDetail(@PathVariable Long id) {
        return ResponseEntity.ok(dashboardService.getPullRequestDetail(id));
    }
}
