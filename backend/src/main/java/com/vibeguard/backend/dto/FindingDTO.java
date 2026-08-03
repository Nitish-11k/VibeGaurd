package com.vibeguard.backend.dto;

public class FindingDTO {
    private Long id;
    private String type; // mutation_gap | ungoverned_commit | duplication | security
    private String severity; // high | medium | low
    private String description;
    private String file;
    private Integer line;

    public FindingDTO() {}

    public FindingDTO(Long id, String type, String severity, String description, String file, Integer line) {
        this.id = id;
        this.type = type;
        this.severity = severity;
        this.description = description;
        this.file = file;
        this.line = line;
    }

    public FindingDTO(String type, String severity, String description, String file, Integer line) {
        this.type = type;
        this.severity = severity;
        this.description = description;
        this.file = file;
        this.line = line;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getFile() { return file; }
    public void setFile(String file) { this.file = file; }

    public Integer getLine() { return line; }
    public void setLine(Integer line) { this.line = line; }
}
