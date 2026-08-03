package com.vibeguard.backend.controller;

import com.vibeguard.backend.dto.GithubWebhookPayload;
import com.vibeguard.backend.dto.RiskReportDTO;
import com.vibeguard.backend.service.GithubWebhookService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/webhooks")
public class WebhookController {

    private final GithubWebhookService githubWebhookService;

    public WebhookController(GithubWebhookService githubWebhookService) {
        this.githubWebhookService = githubWebhookService;
    }

    @PostMapping("/github")
    public ResponseEntity<RiskReportDTO> handleGithubWebhook(
            @RequestHeader(value = "X-GitHub-Event", required = false) String event,
            @RequestBody GithubWebhookPayload payload) {

        RiskReportDTO report = githubWebhookService.processWebhook(payload);
        return ResponseEntity.ok(report);
    }
}
