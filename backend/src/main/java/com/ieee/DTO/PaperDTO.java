package com.ieee.DTO;

import java.time.LocalDateTime;

public class PaperDTO {
    private Long id;

    private String fileName;
    private String filePath;
    private String formId;
    private String title;
    private String abstracta;

    private String domain;
    private Long stage;
    private LocalDateTime submissionDate;
    private Long count;
	private Long total;
	private Long approved;
    private Long rejected;
    private Long inProgress;
    
    public Long getInProgress() {
        return inProgress;
    }
    public void setInProgress(Long inProgress) {
        this.inProgress = inProgress;
    }
    public Long getRejected() {
        return rejected;
    }
    public void setRejected(Long rejected) {
        this.rejected = rejected;
    }
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public String getFileName() {
        return fileName;
    }
    public void setFileName(String fileName) {
        this.fileName = fileName;
    }
    public String getFilePath() {
        return filePath;
    }
    public void setFilePath(String filePath) {
        this.filePath = filePath;
    }
    public String getFormId() {
        return formId;
    }
    public void setFormId(String formId) {
        this.formId = formId;
    }
    public String getTitle() {
        return title;
    }
    public void setTitle(String title) {
        this.title = title;
    }
    public String getAbstracta() {
        return abstracta;
    }
    public void setAbstracta(String abstracta) {
        this.abstracta = abstracta;
    }
    public String getDomain() {
        return domain;
    }
    public void setDomain(String domain) {
        this.domain = domain;
    }
    public Long getStage() {
        return stage;
    }
    public void setStage(Long stage) {
        this.stage = stage;
    }
    public LocalDateTime getSubmissionDate() {
        return submissionDate;
    }
    public void setSubmissionDate(LocalDateTime submissionDate) {
        this.submissionDate = submissionDate;
    }
	@Override
	public String toString() {
		return "FileDataDto [id=" + id + ", fileName=" + fileName + ", filePath=" + filePath + ", formId=" + formId
				+ ", title=" + title + ", abstracta=" + abstracta + ", domain=" + domain + ", stage=" + stage
				+ ", submissionDate=" + submissionDate  + ", count=" + count + ", total="
				+ total + ", approved=" + approved + ", rejected=" + rejected + ", inProcess=" + inProgress + "]";
	}
    public Long getCount() {
        return count;
    }
    public void setCount(Long count) {
        this.count = count;
    }
    public Long getTotal() {
        return total;
    }
    public void setTotal(Long total) {
        this.total = total;
    }
    public Long getApproved() {
        return approved;
    }
    public void setApproved(Long approved) {
        this.approved = approved;
    }


    
}
