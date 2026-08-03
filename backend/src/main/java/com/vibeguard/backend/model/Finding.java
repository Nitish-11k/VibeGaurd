package com.vibeguard.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "findings")
public class Finding {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "pr_id", nullable = false)
    private Long prId;

    @Column(nullable = false)
    private String type; // mutation_gap | ungoverned_commit | duplication | security

    @Column(nullable = false)
    private String severity; // high | medium | low

    @Column(length = 2048, nullable = false)
    private String description;

    @Column(name = "file_path")
    private String filePath;

    @Column(name = "line_number")
    private Integer lineNumber;

    public Finding() {}

    public Finding(Long prId, String type, String severity, String description, String filePath, Integer lineNumber) {
        this.prId = prId;
        this.type = type;
        this.severity = severity;
        this.description = description;
        this.filePath = filePath;
        this.lineNumber = lineNumber;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getPrId() { return prId; }
    public void setPrId(Long prId) { this.prId = prId; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }

    public Integer getLineNumber() { return lineNumber; }
    public void setLineNumber(Integer lineNumber) { this.lineNumber = lineNumber; }
}
