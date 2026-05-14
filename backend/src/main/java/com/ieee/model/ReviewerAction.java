package com.ieee.model;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;

import com.fasterxml.jackson.annotation.JsonIgnore;


@Entity
public class ReviewerAction {

@Id
@GeneratedValue(strategy = GenerationType.AUTO)
private Long id;

@ManyToOne
@JsonIgnore
@JoinColumn(name = "formId") 
private Reviewer formId;

// @CreationTimestamp
private String dateOfAction;

private Long marks;
private String feedBack;

private Long reviewerId;

@JoinColumn(name="stage")
private Long stage;

public Long getId() {
    return id;
}

public void setId(Long id) {
    this.id = id;
}

public Reviewer getFormId() {
    return formId;
}

public void setFormId(Reviewer formId) {
    this.formId = formId;
}

public String getUpdate_date() {
    return dateOfAction;
}

public void setUpdate_date(String update_date) {
    this.dateOfAction = update_date;
}

public Long getMarks() {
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
}

public ReviewerAction() {
}

public ReviewerAction(Long id, Reviewer formId, String dateOfAction, Long marks, String feedBack, Long stage,Long reviewerId) {
    this.id = id;
    this.formId = formId;
    this.dateOfAction = dateOfAction;
    this.marks = marks;
    this.feedBack = feedBack;
    this.stage = stage;
    this.reviewerId=reviewerId;
}

public String getDateOfAction() {
    return dateOfAction;
}

public void setDateOfAction(String dateOfAction) {
    this.dateOfAction = dateOfAction;
}

public Long getReviewerId() {
    return reviewerId;
}

public void setReviewerId(Long reviewerId) {
    this.reviewerId = reviewerId;
}



    
}
