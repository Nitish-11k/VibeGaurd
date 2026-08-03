package com.vibeguard.backend.dto;

import java.util.List;

public class ClaudeReviewResponseDTO {
    private List<FindingDTO> findings;

    public ClaudeReviewResponseDTO() {}

    public ClaudeReviewResponseDTO(List<FindingDTO> findings) {
        this.findings = findings;
    }

    public List<FindingDTO> getFindings() { return findings; }
    public void setFindings(List<FindingDTO> findings) { this.findings = findings; }
}
