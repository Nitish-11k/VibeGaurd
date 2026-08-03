package com.vibeguard.backend.dto;

public class OrgUsageDTO {
    private Long orgId;
    private String orgName;
    private String planTier;
    private Integer activeSeats;
    private Integer maxSeats;
    private Integer prScansThisMonth;
    private Integer monthlyScanQuota;
    private Integer highRiskPrsBlocked;

    public OrgUsageDTO() {}

    public Long getOrgId() { return orgId; }
    public void setOrgId(Long orgId) { this.orgId = orgId; }

    public String getOrgName() { return orgName; }
    public void setOrgName(String orgName) { this.orgName = orgName; }

    public String getPlanTier() { return planTier; }
    public void setPlanTier(String planTier) { this.planTier = planTier; }

    public Integer getActiveSeats() { return activeSeats; }
    public void setActiveSeats(Integer activeSeats) { this.activeSeats = activeSeats; }

    public Integer getMaxSeats() { return maxSeats; }
    public void setMaxSeats(Integer maxSeats) { this.maxSeats = maxSeats; }

    public Integer getPrScansThisMonth() { return prScansThisMonth; }
    public void setPrScansThisMonth(Integer prScansThisMonth) { this.prScansThisMonth = prScansThisMonth; }

    public Integer getMonthlyScanQuota() { return monthlyScanQuota; }
    public void setMonthlyScanQuota(Integer monthlyScanQuota) { this.monthlyScanQuota = monthlyScanQuota; }

    public Integer getHighRiskPrsBlocked() { return highRiskPrsBlocked; }
    public void setHighRiskPrsBlocked(Integer highRiskPrsBlocked) { this.highRiskPrsBlocked = highRiskPrsBlocked; }
}
