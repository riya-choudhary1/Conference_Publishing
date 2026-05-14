package com.ieee.model;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import javax.persistence.CascadeType;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.JoinColumn;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import javax.persistence.OneToOne;

@Entity
public class FileData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fileName;
    private String filePath;

    @OneToMany(cascade = CascadeType.ALL)
    private List<Author> authors;

    private String formId;
    private String title;
    private String abstracta;

    private String domain;

    @ManyToOne
    @JoinColumn(name = "user_id") 
    private User user;

  
    private Long stage;
     @OneToOne(mappedBy = "fileData")
    private Reviewer reviewer;


    

    private LocalDateTime submissionDate; // New field for submission date

  

    public FileData() {
        this.formId = generateFormId();
        this.submissionDate = LocalDateTime.now(); // Set submission date to current time when file data is created
    }

    private String generateFormId() {
        UUID uuid = UUID.randomUUID();
        String randomUUIDString = uuid.toString().replace("-", "").substring(0, 16);
        return randomUUIDString;
    }

    public FileData(Long id, String fileName, String filePath, List<Author> authors, String formId, String title,
    String abstracta, String domain, User user, Long stage, Reviewer reviewer, LocalDateTime submissionDate) {
this.id = id;
this.fileName = fileName;
this.filePath = filePath;
this.authors = authors;
this.formId = formId;
this.title = title;
this.abstracta = abstracta;
this.domain = domain;
this.user = user;
this.stage = stage;
this.reviewer = reviewer;
this.submissionDate = submissionDate;
}

    public String getDomain() {
        return domain;
    }

    public void setDomain(String domain) {
        this.domain = domain;
    }

    public String getFormId() {
        return formId;
    }

    public void setFormId(String formId) {
        this.formId = formId;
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

    public List<Author> getAuthors() {
        return authors;
    }

    public void setAuthors(List<Author> authors) {
        this.authors = authors;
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

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public LocalDateTime getSubmissionDate() {
        return submissionDate;
    }

    public void setSubmissionDate(LocalDateTime submissionDate) {
        this.submissionDate = submissionDate;
    }

    public Long getStage() {
        return stage;
    }

    public void setStage(Long stage) {
        this.stage = stage;
    }

    public Reviewer getReviewer() {
        return reviewer;
    }

    public void setReviewer(Reviewer reviewer) {
        this.reviewer = reviewer;
    }
}