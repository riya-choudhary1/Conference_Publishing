package com.ieee.model;

import java.util.List;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;

import com.fasterxml.jackson.annotation.JsonIgnore;




@Entity
public class Reviewer {
    @Id
    private String formId;
    private Long marks;
    private String feedBack;
    private Long stage;
    private String lastUpdateDate;
    private Long reviewerId;
    private String title;

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    @ManyToOne
    @JoinColumn(name = "file_data_id")
    @JsonIgnore
    private FileData fileData;

    @OneToMany(mappedBy = "formId") // Specify the name of the field in the ReviewerAction entity
    private List<ReviewerAction> reviewerActions;

   

    public List<ReviewerAction> getReviewerActions() {
    return reviewerActions;
}

public void setReviewerActions(List<ReviewerAction> reviewerActions) {
    this.reviewerActions = reviewerActions;
}

    public String getFormId() {
        return formId;
    }

    public void setFormId(String formId) {
        this.formId = formId;
    }

    public Long  getMarks() {
        return marks;
    }

    public void setMarks(Long marks) {
        this.marks = marks;
    }

    public String getFeedBack() {
        return feedBack;
    }

    public void setFeedBack(String feedBack) {
        this.feedBack = feedBack;
    }

    public Long getStage() {
        return stage;
    }

    public void setStage(Long stage) {
        this.stage = stage;
        if (fileData != null) {
            fileData.setStage(stage);
        }
    }

    public String getLastUpdateDate() {
        return lastUpdateDate;
    }

    public void setLastUpdateDate(String lastUpdateDate) {
        this.lastUpdateDate = lastUpdateDate;
    }

    public Long getReviewerId() {
        return reviewerId;
    }

    public void setReviewerId(Long reviewerId) {
        this.reviewerId = reviewerId;
    }

    public Reviewer() {
    }

    public Reviewer(String formId, Long marks, String feedBack, Long stage, String lastUpdateDate, Long reviewerId,
    FileData fileData, List<ReviewerAction> reviewerActions,String title) {
this.formId = formId;
this.marks = marks;
this.feedBack = feedBack;
this.stage = stage;
this.lastUpdateDate = lastUpdateDate;
this.reviewerId = reviewerId;
this.fileData = fileData;
this.reviewerActions = reviewerActions;
this.title=title;
}
    public FileData getFileData() {
        return fileData;
    }

    public void setFileData(FileData fileData) {
        this.fileData = fileData;
    }
    


}
